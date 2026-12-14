
interface ConfirmReturnDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  itemName: string
  onConfirm: () => void
}

export function ConfirmReturnDialog({
  open,
  onOpenChange,
  itemName,
  onConfirm,
}: ConfirmReturnDialogProps) {
  if (!open) return null

  function handleConfirm() {
    onConfirm()
    onOpenChange(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-description"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2
          id="dialog-title"
          className="text-lg font-semibold text-slate-900"
        >
          Confirmar devolução
        </h2>

        <p
          id="dialog-description"
          className="mt-3 text-sm leading-5 text-slate-600"
        >
          Confirma que o item {itemName} foi devolvido pelo solicitante?
          Após a confirmação, a solicitação será marcada como devolvida
          e o item ficará disponível novamente no inventário.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className="cursor-pointer rounded-xl bg-green-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-800"
          >
            Confirmar devolução
          </button>
        </div>
      </div>
    </div>
  )
}
