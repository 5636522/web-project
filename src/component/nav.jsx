export function nav(){
    return(
         <>
    <div>
      <nav>
        <span>ChickenRepublic</span>
        <ul>
          <li><a href="">Home</a></li>
          <li><a href="">About</a></li>
          <li><a href="">Services</a></li>
          <li><a href="">Gallery</a></li>
          <li><a href="">Staff</a></li>
          <li><a href="">Contact Us</a></li>
        </ul>
      </nav>

      <div>
        <h3>Email Us</h3>
        <input type="text" name='name' id='name' placeholder='Your name' className='border '/>
        <input type="email" name='email' id='email' placeholder='Your email' className='border'/>
        <input type="text" name='subject' id='subject' placeholder='subject' className='border'/>
        <textarea name="area" id="area" placeholder='Enter your massage' cols='30' rows='10' className='border'></textarea>
      </div>
      <div className='width-5 height-'>
      <button className=''>SEND</button>
      <button className=''>Clear</button>
      </div>
    </div>

    
    
    </>

    )
}