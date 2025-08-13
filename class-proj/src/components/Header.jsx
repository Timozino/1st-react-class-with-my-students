const Header = () =>{
    let addNum = 2 + 2;
    const multiply= (a,b) => a*b;
    return (
        <>
        <h1 className="container">Welcome to my Website</h1>
        <nav>
            <a href="">Home</a>
            <a href="">About</a>
            <a href="">Contact</a>

        </nav>
        <p>{addNum}</p>
        <h1>{multiply(3,3)}</h1>
        </>
    )
}
export default Header;