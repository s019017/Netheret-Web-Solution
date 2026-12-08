//Submit ticket

document.getElementById('submitTickets').addEventListener('submit', async (event) => {
    // Title Validation
    const title = document.getElementById('submitTitle').value.trim();
    if (title === '') {
        event.preventDefault();
        alert('Please enter a ticket title.');
        return;
    }
    if (title.length < 5) {
        event.preventDefault();
        alert('The ticket title must be at least 5 characters long.');
        return;
    }
    if (title.length > 100) {
        event.preventDefault();
        alert('The ticket title cannot exceed 100 characters.');
        return;
    }

    // Desc Validation
    const desc = document.getElementById("submitDesc").value.trim();
    if (desc.length === 0) {
        event.preventDefault();
        alert("Please enter a description.");
        return;
    }
    if (desc.length < 10) {
        event.preventDefault();
        alert("Description must be at least 10 characters long.");
        return;
    }
    if (desc.length > 500) {
        event.preventDefault();
        alert("Description cannot exceed 500 characters.");
        return;
    }

    // Status Validation
    const status = document.getElementById("submitStatus").value.trim();
    if (
        status !== "Not Started" &&
        status !== "In Progress" &&
        status !== "Completed"
    ) {
        event.preventDefault();
        alert("Please select a valid status.");
        return;
    }

    //name validation
    const name = document.getElementById('submitName').value.trim();
    if (name === '') {
        alert('Name is required.');
        event.preventDefault();
        return;
    } else if (name.length < 2 || name.length > 50) {
        alert('Name must be between 2 and 50 characters.');
        event.preventDefault();
        return;
    } else if (!/^[A-Za-z\s'-]+$/.test(name)) {
        alert('Name can only contain letters, spaces, apostrophes, and hyphens.');
        event.preventDefault();
        return;
    };

    //email validation
    const email = document.getElementById("submitEmail").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        event.preventDefault();
        alert("Please enter a valid email address.");
        return;
    };

    const ticket = {
        title: title,
        description: desc,
        status: status,
        name: name,
        email: email
    };

    const response = await fetch('/api/tickets', {
        method:"POST",
        body:JSON.stringify(ticket),
        headers: {"Content-Type" : "application/json"}
    });

    if(!response.ok){
        return console.log("There was an error when submitting the ticket.")
    }
    
    alert("Success");
});


//Submit ticket

document.getElementById('staffAdding').addEventListener('submit', async (event) => {
    //name validation
    const name = document.getElementById('newStaffName').value.trim();
    if (name === '') {
        alert('Name is required.');
        event.preventDefault();
        return;
    } else if (name.length < 2 || name.length > 50) {
        alert('Name must be between 2 and 50 characters.');
        event.preventDefault();
        return;
    } else if (!/^[A-Za-z\s'-]+$/.test(name)) {
        alert('Name can only contain letters, spaces, apostrophes, and hyphens.');
        event.preventDefault();
        return;
    };

    //email validation
    const email = document.getElementById("newStaffEmail").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        event.preventDefault();
        alert("Please enter a valid email address.");
        return;
    };

    const phone = document.getElementById("newStaffPhone").value.trim();

    /*
    Start pattern for test
    /^
        (
            Start of optional parenthesis / condition
            \(?
                Either 0 or +44
                (0|\+44)
                Exactly one digit between 1-9
                [1-9]{1}
                Between 1-4 digits, lazily matched ie as little characters as possible
                \d{1,4}?
            End of optional parenthesis / condition
            \)?
            Optional white space
            \s?
            Between 3-4 digits
            \d{3,4}
            Optional white space
            \s?
            Between 3-4 digits
            \d{3,4}
        )
    End pattern for test
    $/

    */

    if(!/^(\(?(0|\+44)[1-9]{1}\d{1,4}?\)?\s?\d{3,4}\s?\d{3,4})$/.test(phone)){
        event.preventDefault();
        alert("You must enter a valid phone number");
        return;
    }

    const role = document.getElementById("newStaffRole").value;
    if (role == "none"){
        event.preventDefault()
        alert("You must select a role for this staff member");
        return;
    }

    const staff = {
        name: name,
        email: email,
        phone: phone,
        role: role
    };
    
    const response = await fetch('/api/staff', {
        method:"POST",
        body:JSON.stringify(staff),
        headers: {"Content-Type" : "application/json"}
    });

    if(!response.ok){
        return console.log("There was an error when submitting the new staff member.")
    }

    alert("Success");

});
