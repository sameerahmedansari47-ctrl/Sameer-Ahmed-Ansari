// toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navigation = document.querySelector('.navigation');

menuIcon.onClick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navigation.classList.toggle('active');
}



// all scroll section active links
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });
}


// sticky navbar

let header = document.querySelector('header');

window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > 100);
});


// remove toggle icon navbar

menuIcon.classList.remove('fa-xmark');
menuIcon.classList.remove('active');



  const scriptURL = 'https://script.google.com/macros/s/AKfycbwChSvaLT4PEW0p28pnf_39Ea7fvXpmhL9Lj0b8jNWQzUY7gJgl58LvnbdMfhoUx8i-Lw/exec'
  const form = document.forms['submit-to-google-sheet']
  const msg = document.getElementById("msg");

  form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
      .then(response => {
        msg.innerHTML = "Message Sent Successfully"
        setTimeout(function(){
            msg.innerHTML = ""
        },5000)
        form.reset()
        console.log('Success!', response)
      })
      .catch(error => console.error('Error!', error.message))
  })