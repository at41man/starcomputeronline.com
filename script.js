document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');
    const buttonsContainer = document.createElement('div');
    buttonsContainer.id = 'scroll-buttons';
    
    sections.forEach((section, index) => {
        const button = document.createElement('button');
        button.classList.add('scroll-button');
        button.innerHTML = `Go to ${section.id.replace('-', ' ')}`;
        button.addEventListener('click', () => {
            section.scrollIntoView({ behavior: 'smooth' });
        });
        buttonsContainer.appendChild(button);
    });

    document.body.appendChild(buttonsContainer);
});
