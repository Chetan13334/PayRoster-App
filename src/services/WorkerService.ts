const API_URL = 'https://payrosterbackend.vercel.app/api/workers';

export const WorkerService = {
    async getWorkers() {
        const token = localStorage.getItem('token');
        const response = await fetch(API_URL, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) throw new Error('Failed to fetch workers');
        return await response.json();
    },

    async createWorker(workerData: { name: string; phone?: string; role?: string; daily_wage: number }) {
        const token = localStorage.getItem('token');
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(workerData)
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to create worker');
        }
        return await response.json();
    },

    async getWorkerById(id: string) {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) throw new Error('Worker not found');
        return await response.json();
    }
};
