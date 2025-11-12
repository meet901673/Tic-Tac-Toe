
export default function Gameover({winner}){

    return<>
    {winner && <p className='winner'>  {winner} you win</p>}
    {!winner && <p className='winner'>It's Draw </p>}
    </>
}