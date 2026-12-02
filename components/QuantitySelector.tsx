type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  size?: "sm" | "md";
};

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  size = "sm",
}: QuantitySelectorProps) {
  const current = Number.isFinite(value) ? value : min;
  const groupClass =
    size === "md"
      ? "input-group product-card__qty"
      : "input-group input-group-sm product-card__qty";

  return (
    <div className={groupClass} style={{ maxWidth: size === "md" ? 180 : 140 }} role="group" aria-label="Количество">
      <button
        className="btn btn-outline-secondary"
        type="button"
        onClick={() => onChange(Math.max(min, current - 1))}
        disabled={current <= min}
        aria-label="Уменьшить количество"
      >
        −
      </button>
      <span className="form-control text-center fw-semibold" aria-live="polite" data-testid="quantity">
        {String(current).padStart(2, "0")}
      </span>
      <button
        className="btn btn-outline-secondary"
        type="button"
        onClick={() => onChange(current + 1)}
        aria-label="Увеличить количество"
      >
        +
      </button>
    </div>
  );
}
