export interface PaymentDocument {
    [key: string]: any
}
export interface IPaymentRepository {
    create(userId: string, orderId: number | string): Promise<PaymentDocument>;
    getPaymentById(paymentId: number | string): Promise<PaymentDocument | null>;
    getPaymentByField(field: any): Promise<PaymentDocument | null>;
    getAllPayments(): Promise<PaymentDocument[]>
}