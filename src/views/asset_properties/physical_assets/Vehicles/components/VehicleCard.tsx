"use client"
import AssetPopOver from '@/src/components/ui/pop_over/AssetPopOver'
import { VehicleSearchResponse } from '@/src/interfaces/asset_properties/physical/vehicleTypes'
import { CalendarDays, CarFront, CircleGauge, ImageOff, Palette } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const VehilceCard = ({id, assetId, assetName, image, currency, currentValue, make, model, year, color, mileage }: VehicleSearchResponse) => {
    const [imageLoaded, setImageLoaded] = useState<boolean>(false)
    const basePath = "/assets/physical/vehicles";

    
  return (
    <div key={id} className='w-full relative rounded-lg overflow-hidden border border-gray-300 bg-white hover:shadow transition-shadow duration-150 cursor-pointer'>

        <AssetPopOver basePath={basePath} id={id} assetId={assetId} assetCategory="Vehicles" assetName={assetName} />

        <div className={`relative w-full h-80 bg-gray-900/50 ${image && !imageLoaded ? "animate-pulse [animation-duration:1s]" : ""}`}>
            {image ?
              <Image src={image.imageUrl} alt={assetName} fill className={`object-cover ${imageLoaded ? "opacity-100" : "opacity-0"} transition-opacity duration-200`} unoptimized onLoad={() => setImageLoaded(true)}/>
              :
              <div className='w-full h-full flex items-center justify-center text-sm text-gray-700'>
                <div>
                  <ImageOff className='mx-auto' />
                  <span>No image</span>
                </div>
              </div>
            }

        </div>

        <div className='py-4 px-3 border-t'>
          <p className='text-xs text-gray-700'>{make}</p>
          <Link href={`${basePath}/${id}`} className='mb-2 text-sm hover:underline text-wrap'>{assetName}</Link>

          <div className='flex flex-row flex-wrap gap-x-5 text-sm mb-1 border-b pb-1'>
            <div className='flex gap-x-1 items-center'>
              <CarFront size={15}/>
              <span>{model}</span>
            </div>

            <div className='flex gap-x-1 items-center'>
              <Palette size={15}/>
              <span>{color}</span>
            </div>

            <div className='flex gap-x-1 items-center'>
              <CalendarDays size={15}/>
              <span>{year}</span>
            </div>

           {mileage && 
           <div className='flex gap-x-1 items-center'>
              <CircleGauge size={15}/>
              <span>{mileage.toLocaleString("en-us", {maximumFractionDigits: 2})} km</span>
            </div>
            }
          </div>

          <div className='flex items-center justify-between text-sm pt-1'>
            <span className='text-gray-700'>current value</span> 
            <span>{currency} {currentValue.toLocaleString("en-US", {maximumFractionDigits: 2})}</span> 
          </div>
          
        </div>

    </div>
  )
}

export default VehilceCard