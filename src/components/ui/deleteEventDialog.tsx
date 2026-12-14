interface Event {
    _id: string
    title: string
    description: string
    type: 'meeting' | 'event'
    date: string
    start_time: string
    location: string
}

interface DeleteEventDialogProps {
    event: Event | null
    isDeleting: boolean
    onClose: () => void
    onConfirm: () => void
}

export default function DeleteEventDialog({
    event,
    isDeleting,
    onClose,
    onConfirm
}: DeleteEventDialogProps) {

    if (!event) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-event-title"
                className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
            >
                <div className="mb-5">
                    <h2
                        id="delete-event-title"
                        className="text-lg font-semibold text-gray-900"
                    >
                        Excluir evento
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                        Tem certeza de que deseja excluir o evento{' '}
                        <span className="font-semibold text-gray-800">
                            {event.title}
                        </span>
                        ? Essa ação não poderá ser desfeita.
                    </p>
                </div>

                <div className="flex justify-end gap-3">

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isDeleting}
                        className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isDeleting ? 'Excluindo...' : 'Confirmar exclusão'}
                    </button>

                </div>
            </div>
        </div>
    )
}
