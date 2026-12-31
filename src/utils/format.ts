
export function formatDate(data: string): string {
    if(!data) return '';
    const [y, m, d] = data.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })
}

