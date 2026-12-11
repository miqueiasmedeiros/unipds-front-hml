
import { FC } from "react";
const MeuNome: FC<{ nome: string }> = (props) => {
    return <p>{props.nome}</p>
}
export default MeuNome;