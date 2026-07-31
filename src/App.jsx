export default function App(){
  const alunos = ['Ana', 'João', 'Carlos']



  return(

      <div style={{ padding: 20}}>

        <ul>

            {alunos.map(  (aluno, index)=> (
              
              <li key={index}> {aluno} </li>

              ))}


        </ul>



    </div>
  )
}