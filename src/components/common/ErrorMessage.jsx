import errorStringing from "../../utils/errorUtils";

export function ErrorMessage({ error }) {
    return (
        <p>
            Error! {errorStringing(error)};
        </p>
    )
}