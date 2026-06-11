import { useParams } from 'react-router-dom';

export default function EditReport() {
    const { id } = useParams();

    return(
        <p>EditReport would be here; {id}</p>
    )
}