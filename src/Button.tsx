
type ButtonPropsType = {
    name: string
    onClick?: () => void
    className?: string
}

export const Button = ({name, onClick, className} : ButtonPropsType) => {
    return(
        <button className={className} onClick={onClick}>{name}</button>
    )
}