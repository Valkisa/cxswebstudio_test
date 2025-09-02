gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

if (ScrollTrigger.isTouch !== 1) {

	ScrollSmoother.create({
		wrapper: '.wrapper',
		content: '.content',
		smooth: 1.5,
		effects: true
	})

	gsap.fromTo('.hero-section', { opacity: 1 }, {
		opacity: 0,
		scrollTrigger: {
			trigger: '.hero-section',
			start: 'center',
			end: '820',
			scrub: true
		}
	})

	let itemsL = gsap.utils.toArray('.gallery__left .gallery__item')

	itemsL.forEach(item => {
		gsap.fromTo(item, { opacity: 0, x: -50 }, {
			opacity: 1, x: 0,
			scrollTrigger: {
				trigger: item,
				start: '-650',
				end: '-50',
				scrub: true
			}
		})
	})

	let itemsR = gsap.utils.toArray('.gallery__right .gallery__item')

	itemsR.forEach(item => {
		gsap.fromTo(item, { opacity: 0, x: 50 }, {
			opacity: 1, x: 0,
			scrollTrigger: {
				trigger: item,
				start: '-650',
				end: 'top',
				scrub: true
			}
		})
	})

	gsap.fromTo('.row', { y: '100%', opacity: 0 }, {
		y: '0%',
		opacity: 1,
		scrollTrigger: {
		  trigger: '.row',
		  start: 'top bottom', // Анимацията започва, когато горната част на елемента е в долния край на прозореца
		  end: 'bottom top', // Анимацията завършва, когато долната част на елемента достигне горната част на прозореца
		  scrub: true
		}
	  });




	  gsap.fromTo('.contact__up', { y: '100%', opacity: 0 }, {
		y: '0%',
		opacity: 1,
		scrollTrigger: {
		  trigger: '.contact__up',
		  start: 'top bottom', // Анимацията започва, когато горната част на елемента е в долния край на прозореца
		  end: 'bottom top', // Анимацията завършва, когато долната част на елемента достигне горната част на прозореца
		  scrub: true
		}
	  });


	  
	  const contactR = document.querySelectorAll('.contact__item');

	  contactR.forEach(item => {
		gsap.fromTo(item, { opacity: 0, x: 50 }, {
		  opacity: 1, x: 0,
		  scrollTrigger: {
			trigger: item,
			start: 'top bottom',
			end: 'center =-10%',
			scrub: true
		  }
		});
	  });

}



// Get the button:
let mybutton = document.getElementById("myBtn");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}


function changeLanguage(language) {
	let elements = document.querySelectorAll('.translate');

  
	for (let i = 0; i < elements.length; i++) {
	  let element = elements[i];


	  let enText = element.querySelector('[id^="enText"]');
	  let enContent = element.querySelector('[id^="enContent"]');
	  let bgText = element.querySelector('[id^="bgText"]');
	  let bgContent = element.querySelector('[id^="bgContent"]');
  
	  if (enText && enContent && bgText && bgContent) {
		if (language === 'en') {
		  enText.style.display = 'block';
		  enContent.style.display = 'block';
		  bgText.style.display = 'none';
		  bgContent.style.display = 'none';
		} else if (language === 'bg') {
		  enText.style.display = 'none';
		  enContent.style.display = 'none';
		  bgText.style.display = 'block';
		  bgContent.style.display = 'block';
		}
	  }
	
	}

  }
  
  // Проверяваме предпочитания език на браузъра
  var userLanguage = navigator.language || navigator.userLanguage;
  
  // Ако предпочитаният език е 'bg', показваме българския текст по подразбиране
  if (userLanguage === 'bg') {
	changeLanguage('bg');
  } else {
	changeLanguage('en');
  }
// *******************************************************

// *******************************************************
  