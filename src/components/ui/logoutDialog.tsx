
interface LogoutDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export function LogoutDialog({
    isOpen,
    onClose,
    onConfirm
}: LogoutDialogProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div
                role="dialog"
                aria-modal="true"
                className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
            >
                <h2 className="text-lg font-semibold text-gray-900">
                    Sair da conta?
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                    Tem certeza de que deseja sair da sua conta?
                </p>

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Cancelar
                    </button>

                    <button
                        onClick={onConfirm}
                        className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                        Sair
                    </button>
                </div>
            </div>
        </div>
    );
}
