export interface CreateLiabilityRequest {
    name: string;
    creditor: string;
    category: string;
    currency: string;
    originalAmount: number;
    outstandingAmount: number;
    secured: boolean;
    interestRate?: number;
    startDate?: string;
    maturityDate?: string;
    description?: string;
}

export interface UpdateLiabilityRequest {
    name?: string;
    creditor?: string;
    category?: string;
    currency?: string;
    originalAmount?: number;
    outstandingAmount?: number;
    secured?: boolean;
    interestRate?: number;
    startDate?: string;
    maturityDate?: string;
    description?: string;
}

export interface LiabilityResponse {
    id: string;
    name: string;
    creditor: string;
    category: string;
    currency: string;
    originalAmount: number;
    outstandingAmount: number;
    outstandingAmountUpdatedAt: string;
    secured: boolean;
    interestRate?: number;
    startDate?: string;
    maturityDate?: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
}

export interface LiabilitySearchResponse {
    id: string;
    name: string;
    creditor: string;
    category: string;
    currency: string;
    originalAmount: number;
    outstandingAmount: number;
    secured: boolean;
    maturityDate?: string;
}

export interface CreateLiabilityCollateralRequest {
    liabilityId: string;
    name: string;
    description?: string;
    currency: string;
    estimatedValue: number;
}

export interface UpdateLiabilityCollateralRequest {
    name?: string;
    description?: string;
    currency?: string;
    estimatedValue?: number;
}

export interface LiabilityCollateralResponse {
    id: string;
    liabilityId: string;
    name: string;
    description?: string;
    currency: string;
    estimatedValue: number;
    createdAt: string;
    updatedAt: string;
}

export interface LiabilityCollateralSearchResponse {
    id: string;
    liabilityId: string;
    name: string;
    currency: string;
    estimatedValue: number;
}

export interface CreateLiabilityPaymentRequest {
    liabilityId: string;
    paymentScheduleId?: string;
    amountPaid: number;
    paymentDate: string;
    reference?: string;
}

export interface LiabilityPaymentResponse {
    id: string;
    liabilityId: string;
    paymentScheduleId?: string;
    amountPaid: number;
    paymentDate: string;
    reference?: string;
    createdAt: string;
}

export interface LiabilityPaymentSearchResponse {
    id: string;
    liabilityId: string;
    paymentScheduleId?: string;
    amountPaid: number;
    paymentDate: string;
    reference?: string;
}

export interface CreateLiabilityPaymentScheduleRequest {
    liabilityId: string;
    instalmentAmount: number;
    instalmentDueDate: string;
    frequency: string;
    active: boolean;
}

export interface UpdateLiabilityPaymentScheduleRequest {
    instalmentAmount?: number;
    instalmentDueDate?: string;
    frequency?: string;
    active?: boolean;
}

export interface LiabilityPaymentScheduleResponse {
    id: string;
    liabilityId: string;
    instalmentAmount: number;
    instalmentDueDate: string;
    frequency: string;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface LiabilityPaymentScheduleSearchResponse {
    id: string;
    liabilityId: string;
    instalmentAmount: number;
    instalmentDueDate: string;
    frequency: string;
    active: boolean;
}

export interface LiabilitySummaryResponse {
    currency: string;
    total: number;
    count: number;
}

export interface LiabilityLargestResponse {
    name: string;
    total: number;
}

export interface LiabilityMonthlyTrend {
    month: string;
    total: number;
}

export interface LiabilityValuationHistoryResponse {
    id: string;
    liabilityId: string;
    liabilityName: string;
    currency: string;
    outstandingAmount: number;
    recordedAt: string;
}

export interface LiabilityValuationHistorySearchResponse {
    id: string;
    liabilityId: string;
    liabilityName: string;
    currency: string;
    outstandingAmount: number;
    recordedAt: string;
}
