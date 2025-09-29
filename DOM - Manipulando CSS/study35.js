function clicou() {
    const black = document.querySelectorAll('.black');
    
    black.forEach(black => {
    black.style.backgroundColor = '#000000';
    black.style.borderRadius = '50px';
    black.style.width = '200px';
    black.style.textAlign = 'center';
    black.style.display = 'flex';
    black.style.justifyContent = 'center';
    black.style.fontWeight = 'bold';
    black.style.color = 'white';
    });


    const white = document.querySelectorAll('.white');
    white.forEach(white => {
    white.style.backgroundColor = 'white';
    white.style.borderRadius = '50px';
    white.style.width = '200px';
    white.style.textAlign = 'center';
    white.style.display = 'flex';
    white.style.justifyContent = 'center';
    white.style.fontWeight = 'bold';
    white.style.color = 'black';
    });

    document.body.style.backgroundColor = '#BFB8BF';


}