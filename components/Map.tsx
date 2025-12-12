"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

const NEXT_PUBLIC_MAPS_API_KEY = 'AIzaSyCXAdPM73b69IaPFud7tBB7cDP33sTcgoA';
export default function Map() {
    const mapRef = React.useRef<HTMLDivElement>(null);

    useEffect(() => {
        const loader = new Loader({
            apiKey: NEXT_PUBLIC_MAPS_API_KEY as string, //process.env.NEXT_PUBLIC_MAPS_API_KEY as string, // Accessing the API key from .env.local
            version: 'weekly',
        });

        const initMap = async () => {
            await loader.load();

            const position = {
                lat: 9.734531509718297, // Latitude for the default center
                lng: 80.02629511406639, // Longitude for the default center
            };

            const mapOptions: google.maps.MapOptions = {
                center: position,
                zoom: 18,
                mapId: 'VAAZHVAHAM', // Replace with your actual map ID if needed
            };

            // Set up the map
            if (mapRef.current) {
                const map = new google.maps.Map(mapRef.current, mapOptions);

                // Add a marker for "End Hunger"
                /* const marker =  */new google.maps.Marker({
                    position: position, // Same as the center of the map
                    map: map,
                    title: "Vaazhvaham", // This will be shown when the user hovers over the marker
                    icon: {
                        url: '/photos/location.png',//"https://maps.gstatic.com/mapfiles/ms/icons/red-dot.png", // Use a location shape icon
                        scaledSize: new google.maps.Size(40, 40), // Adjust the size of the icon
                    }
                });

                // Create an info window for the label
                /* const infoWindow = new google.maps.InfoWindow({
                    content: `
                        <div style="background-color: white; border-radius: 5px; font-weight: bold;">
                            Vaazhvaham
                        </div>
                    `,
                    position: position, // Position the info window at the marker's location
                }); */

                // Open the info window above the marker
                //infoWindow.open(map, marker);
            }
        };

        initMap();
    }, []); // Empty dependency array ensures this runs once on mount

    return (
        <div>
            <div className='w-full lg:h-96 h-[300px]' ref={mapRef}></div> {/* Set height for the map */}
        </div>
    );
}
