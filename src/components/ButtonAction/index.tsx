import './background-animate.css'

interface ButtonActionProps {
  text: string,
  isBudget?: boolean,
  blue?: boolean,
}

export function ButtonAction({ text, isBudget, blue }: ButtonActionProps) {
  const defaultStyle = "bg-button-primary hover:bg-button-primary-h text-button-primary text-lg font-bold p-4 px-5 rounded-xl transition-all"

  if (isBudget && !blue) {
    return (
      <a
        href="https://www.linkedin.com/in/maxwell-santos-2ab722210/"
        className={`${defaultStyle} flex justify-between items-center w-full mt-10`}>
        <span>{text}</span>
        <img src="./arrow.svg" alt="flecha para a direita" width={24} />
      </a>
    )

  } else if (isBudget && blue) {
    return (
      <a
        href="https://www.linkedin.com/in/maxwell-santos-2ab722210/"
        className="bg-budget-end hover:bg-budget-end-h text-button-primary text-lg p-4 px-5 rounded-xl transition-all items-center max-[425px]:w-full font-bold">
        {text}
      </a>

    )

  } else {
    return (
      <a
        href="https://www.linkedin.com/in/maxwell-santos-2ab722210/"
        className={`button-action ${defaultStyle} text-center w-full sm:w-fit hover:-translate-y-1`}>
        <span>{text}</span>
      </a>
    )
  }
}
