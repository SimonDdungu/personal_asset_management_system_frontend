"use client"
import React, { ReactNode, useState } from 'react'
import { AssetCoverImages, AssetDocuments, BlueButton, WhiteButton } from '..';
import Footer from './Footer';
import { ChevronLeft, PencilIcon, Trash2 } from 'lucide-react';
import { formatDateTime } from '@/src/util/date_time/formatDateTime';
import { useDeleteAsset } from '@/src/hooks/assets/useAssets';
import { DeleteAssetDialog } from '../dialogs/DeleteAssetDialog';
import { ASSET_QUERY_KEYS } from '@/src/constants/react_query/category_keys';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface DetailViewLayoutProps {
    itemId: string
    assetId: string,
    assetCategory?: string,
    assetName: string,
    description?: string,
    assetLabel?: string,
    assetImages?: any,
    assetUploadImageId?: string,
    assetUploadDocId?: string,
    assetDocuments?: any,
    documentCaption?: string,
    imageCaption?: string,
    currentCurrency: string,
    currentValue?: number,
    createdAt: string,
    updatedAt: string,
    children: ReactNode,
    currentValueUpdatedAt: string,
    isLoading?: boolean,
    isFetching?: boolean,
    basePath?: string,
    headerActions?: ReactNode,
}
const DetailViewLayout = ({assetCategory, itemId, assetName, assetUploadImageId, assetImages, assetLabel, children, currentCurrency, currentValue, updatedAt, createdAt, description, assetDocuments, assetUploadDocId, headerActions,
    currentValueUpdatedAt, assetId, isLoading, isFetching, basePath}: DetailViewLayoutProps) => {
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const { mutateAsync: deleteAsset, isPending: isDeleting, error: deleteError } = useDeleteAsset();
    const router = useRouter();
        
        const handleDelete = async (id: string) => {
          try {
            await deleteAsset({ id, assetCategory });
            router.replace(basePath ?? "/dashboard");
          } catch (error) {
            console.error("Failed to delete asset:", error);
          }
        };
    
  return (
    <section>
        <div className='box-border px-10 pt-10 pb-20'>
            <div className='mb-5'>
                <div className='flex items-center justify-between'>
                    <Link href={basePath ?? "/dashboard"} className='text-xs flex items-center hover:underline'>
                        <ChevronLeft size={25}/> 
                        <span className='text-xl'>{assetCategory ?? "Asset"}</span>
                    </Link>
                    <div className='flex flex-row items-center gap-x-3'>
                       {headerActions}
                       <BlueButton disabled={isLoading || isFetching} link={`${basePath}/${itemId}/edit`} label='Edit' icon={PencilIcon}/>
                       <WhiteButton disabled={isLoading || isFetching || isDeleting} textColor='text-red-600' label='Delete' onClick={() => setDeleteDialogOpen(true)} icon={Trash2}/>
                    </div>
                </div>
            </div>

            <DeleteAssetDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                onConfirm={() => handleDelete(assetId)}
                isDeleting={isDeleting}
                error={deleteError ? "Unable to delete asset. Please try again." : undefined}
                assetName={assetName}      
            />

            <AssetCoverImages itemId={itemId} assetId={assetId} asset_category_query_key={ assetCategory ? ASSET_QUERY_KEYS[assetCategory] : undefined} assetImages={assetImages ?? []} 
            assetName={assetName} uploadId={assetUploadImageId ?? ""} isLoading={isLoading || isFetching} isReFetching={isFetching}/>

                <div className='mb-5 bg-white rounded-lg p-10 text-sm border'>
                    <div className='pb-5 border-b'>
                        <span className='text-xs text-gray-700'>{assetLabel}</span>
                        <h1 className='text-2xl font-medium'>{assetName ?? ""}</h1>
                    </div>

                    <div className='py-5 border-b'>
                        <span className='text-xs text-gray-700'>Current value</span>
                        <p className='text-xl font-medium'>{currentCurrency} {currentValue?.toLocaleString("en-US", {maximumFractionDigits: 2})}</p>
                        <span className='text-xs text-gray-700'>last updated on {formatDateTime(currentValueUpdatedAt)}</span>
                    </div>

                    <div className='py-5 border-b'>
                        <h5 className='mb-4'>Asset Information</h5>
                    
                        {children}

                        <div className=''>
                            <h1 className='mb-2'>Description</h1>
                            <p className='text-gray-700'>
                                {description ?? "No description available"}
                            </p>
                        </div>
                    </div>

                    <div className='pt-5 space-y-4 text-xs'>
                        <div className='flex items-center justify-between'>
                            <span className='text-gray-500'>Created on</span> <span>{createdAt ? formatDateTime(createdAt) : "No data"}</span>
                        </div>

                        <div className='flex items-center justify-between'>
                            <span className='text-gray-500'>Updated on</span> <span>{updatedAt ? formatDateTime(updatedAt) : "No data"}</span>
                        </div>
                    </div>
                </div>

                <AssetDocuments itemId={itemId} asset_category_query_key={ assetCategory ? ASSET_QUERY_KEYS[assetCategory] : undefined} assetDocuments={assetDocuments ?? []} isLoading={isLoading || isFetching} uploadId={assetUploadDocId ?? ""}/>

        </div>

    </section>
  )
}

export default DetailViewLayout