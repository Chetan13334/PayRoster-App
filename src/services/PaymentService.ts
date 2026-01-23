const API_URL = 'https://payrosterbackend.vercel.app/api/payments';

export const PaymentService = {
    async createPayment(paymentData: { worker_id: string; amount: number; type: string; note?: string; payment_date?: string }) {
        const token = localStorage.getItem('token');
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(paymentData)
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to create payment');
        }
        return await response.json();
    },

    async getPaymentsByWorker(workerId: string) {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/${workerId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) throw new Error('Failed to fetch payments');
        return await response.json();
    },

    async getPaymentSummary(workerId: string) {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/summary/${workerId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) throw new Error('Failed to fetch summary');
        return await response.json();
    }
};
