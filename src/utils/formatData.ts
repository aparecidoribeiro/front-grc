
export function formatDate(date: String) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("pt-BR")
}