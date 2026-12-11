import {useEffect, useRef, useState} from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {GYM_CONTACT} from '../data/gymData';

interface ResolvedLocation {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
  googleMapsURI?: string;
}

export function LocationMap() {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedLocation | null>(null);
  const [lookupState, setLookupState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const lastFetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setLookupState('error');
      return;
    }
    if (!placesLib) return;

    const queryKey = GYM_CONTACT.mapSearchQuery;
    if (lastFetchedKeyRef.current === queryKey) return;
    lastFetchedKeyRef.current = queryKey;

    let cancelled = false;

    const findLocation = async () => {
      try {
        const {places} = await placesLib.Place.searchByText({
          textQuery: queryKey,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          region: 'in',
          language: 'en',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const match = places?.[0];
        if (match?.location) {
          setResolvedPlace({
            lat: match.location.lat(),
            lng: match.location.lng(),
            displayName: match.displayName || 'Near Khaitan Hospital, Vikas Nagar',
            formattedAddress:
              match.formattedAddress || GYM_CONTACT.fullAddress,
            googleMapsURI: match.googleMapsURI || undefined,
          });
          setLookupState('ready');
        } else {
          setLookupState('error');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupState('error');
      }
    };

    void findLocation();

    return () => {
      cancelled = true;
    };
  }, [apiStatus, placesLib]);

  if (lookupState === 'error') {
    return (
      <div className="flex h-[360px] flex-col items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 p-6 text-center">
        <MapPin className="h-8 w-8 text-yellow-400 mb-3" aria-hidden="true" />
        <p className="font-display text-2xl font-bold text-white">
          RAV GYM · Vikas Nagar, Gorakhpur
        </p>
        <p className="mt-1 max-w-sm text-sm text-zinc-300">
          {GYM_CONTACT.fullAddress}
        </p>
        <a
          href={GYM_CONTACT.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-yellow-400 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-yellow-300 transition-colors"
        >
          Open Directions in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (lookupState === 'loading' || !resolvedPlace) {
    return (
      <div className="flex h-[360px] flex-col items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 p-6 text-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-700 border-t-yellow-400" />
        <p className="mt-3 text-sm text-zinc-400">
          Loading interactive map for 104 G, Vikas Nagar, Near Khaitan Hospital,
          Gorakhpur...
        </p>
      </div>
    );
  }

  const center = {lat: resolvedPlace.lat, lng: resolvedPlace.lng};

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
      <div className="h-[360px] w-full">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={center}
          defaultZoom={16}
          gestureHandling="greedy"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{width: '100%', height: '100%'}}
        >
          <AdvancedMarker
            ref={markerRef}
            position={center}
            title="RAV GYM — 104 G, Vikas Nagar, Near Khaitan Hospital, Gorakhpur"
            onClick={() => setInfoOpen(true)}
          >
            <Pin
              background="#facc15"
              borderColor="#09090b"
              glyphColor="#09090b"
              scale={1.2}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              onCloseClick={() => setInfoOpen(false)}
              maxWidth={270}
            >
              <div className="p-1 text-zinc-900">
                <p className="text-sm font-bold">
                  RAV GYM — By: {GYM_CONTACT.ownerName}
                </p>
                <p className="mt-0.5 text-xs text-zinc-700">
                  {GYM_CONTACT.addressLine}
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Landmark: {resolvedPlace.displayName}
                </p>
                <a
                  href={
                    resolvedPlace.googleMapsURI || GYM_CONTACT.mapsDirectionsUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-semibold text-blue-700 underline"
                >
                  Open in Google Maps
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 bg-zinc-950/80 px-4 py-3 text-xs text-zinc-400">
        <span>Landmark: {resolvedPlace.displayName}</span>
        <a
          href={resolvedPlace.googleMapsURI || GYM_CONTACT.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-yellow-400 hover:text-yellow-300"
        >
          Get Directions
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
