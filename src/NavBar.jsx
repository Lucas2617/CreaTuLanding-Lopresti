import CartWidger from './CartWidger'

function NavBar() {

    return(

    <div>
    

    <nav>
      <ul>
        <li>Inicio</li>
        <li>Productos</li>
        <li><CartWidger></CartWidger></li>
        <li>Contacto</li>
      </ul>
    </nav>

    </div>

    )

}

export default NavBar