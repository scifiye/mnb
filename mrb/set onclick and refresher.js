// remove one click and dblclick / refresh src
if (confirm("Ok?")) {
	document.querySelectorAll('img').forEach(function(e){
		if(e.getAttribute('onclick') !== null){
			e.removeAttribute('onclick');	
		}
		if(e.getAttribute('ondblclick') !== null){
			e.removeAttribute('ondblclick');	
		}
	}
	);
} else {
	document.querySelectorAll('img').forEach(function(e){
		var myst = e.src;
		e.removeAttribute('src');
		e.setAttribute('src', myst);
	}
	);
}


//

// set one click and dblclick
if (confirm("Ok?")) {
	document.querySelectorAll('img').forEach(function(e){
		e.setAttribute('onclick', 'this.remove();');
	}
	);
} else {
	document.querySelectorAll('img').forEach(function(e){
		e.setAttribute('ondblclick', 'this.remove();');
	}
	);
}