import './Listar.css';



export default function Listar() {

    const url = 'https://www.uninassau.edu.br/sites/mauriciodenassau.edu.br/files/fields/imagemLateral/noticias/2019/11/logo-uninassau.png';

    return (
        <>
            <p id="aula">aula 28.10.2025</p>
            <span>testando</span>
            <div>
            <img src={url} alt="imagem de teste" />
            </div>
        
         </>
         
         
    )
    
}