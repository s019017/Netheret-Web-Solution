//Submit ticket

function ticketValidation(title,desc,status,name,email){
    // Title Validation
    if (title === '') {
        
        alert('Please enter a ticket title.');
        return;
    }
    if (title.length < 5) {
       
        alert('The ticket title must be at least 5 characters long.');
        return;
    }
    if (title.length > 100) {
        
        alert('The ticket title cannot exceed 100 characters.');
        return;
    }

    // Desc Validation
    if (desc.length === 0) {
        
        alert("Please enter a description.");
        return;
    }
    if (desc.length < 10) {
        
        alert("Description must be at least 10 characters long.");
        return;
    }
    if (desc.length > 500) {
        
        alert("Description cannot exceed 500 characters.");
        return;
    }

    // Status Validation
    if (
        status !== "Not Started" &&
        status !== "In Progress" &&
        status !== "Completed"
    ) {
        
        alert("Please select a valid status.");
        return;
    }

    //name validation
    if (name === '') {
        alert('Name is required.');
        
        return;
    } else if (name.length < 2 || name.length > 50) {
        alert('Name must be between 2 and 50 characters.');
        
        return;
    } else if (!/^[A-Za-z\s'-]+$/.test(name)) {
        alert('Name can only contain letters, spaces, apostrophes, and hyphens.');
        
        return;
    };

    //email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        
        alert("Please enter a valid email address.");
        return;
    };
    
    return "Pass"
}

document.getElementById('submitTickets').addEventListener('submit', async (event) => {
    const message = document.getElementById('submitMessage');
    event.preventDefault();
    
    const title = document.getElementById('submitTitle').value.trim();
    const desc = document.getElementById("submitDesc").value.trim();
    const status = document.getElementById("submitStatus").value.trim();
    const name = document.getElementById('submitName').value.trim();
    const email = document.getElementById("submitEmail").value.trim();

    const validationResponse = ticketValidation(title,desc,status,name,email)

    if (!validationResponse) {
        return;
    }

    const ticket = {
        title: title,
        description: desc,
        status: status,
        name: name,
        email: email,
        allocated: "none"
    };
    
    const response = await fetch('/api/tickets', {
        method:"POST",
        body:JSON.stringify(ticket),
        headers: {"Content-Type" : "application/json"}
    });
    if(!response.ok){
        message.textContent = "There was an error when submitting the ticket"
        message.style.backgroundColor = '#f00'
        message.style.color = '#000';
        return console.log("There was an error when submitting the ticket.")
    } else {
        message.style.backgroundColor = '#0f0';
        message.style.color = '#000';
        message.textContent = "Ticket Submitted Successfully"
    }
    document.getElementById('submitTickets').reset();

    alert("Success");
});


//Submit staff

document.getElementById('staffAdding').addEventListener('submit', async (event) => {
    const message = document.getElementById('newStaffMessage');
    event.preventDefault()
    //name validation
    const name = document.getElementById('newStaffName').value.trim();
    if (name === '') {
        alert('Name is required.');
        
        return;
    } else if (name.length < 2 || name.length > 50) {
        alert('Name must be between 2 and 50 characters.');
        
        return;
    } else if (!/^[A-Za-z\s'-]+$/.test(name)) {
        alert('Name can only contain letters, spaces, apostrophes, and hyphens.');
        
        return;
    };

    //email validation
    const email = document.getElementById("newStaffEmail").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        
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
        
        alert("You must enter a valid phone number");
        return;
    }

    const role = document.getElementById("newStaffRole").value;
    if (role == "none"){
        //event.preventDefault()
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
        message.textContent = "There was an error when creating this staff"
        message.style.backgroundColor = '#f00'
        message.style.color = '#000';
        return console.log("There was an error when submitting the new staff member.")
    } else {
        message.textContent = "Staff created successfully."
        message.style.backgroundColor = '#0f0'
        message.style.color = '#000';
    }
    document.getElementById('staffAdding').reset();
    alert("Success");

});


async function editTicketFormFill(id){
    console.log('editTicket started')
    const response = await fetch(`/api/tickets/${id}`);

    if(!response.ok){
        return console.log("There was an error when fetching that ticket.");
    };

    const ticket = await response.json();

    const editForm = document.getElementById('editTickets');
    const editTitle = document.getElementById('editTitle');
    const editDesc = document.getElementById('editDesc');
    const editStatus = document.getElementById('editStatus');
    const editName = document.getElementById('editName');
    const editEmail = document.getElementById('editEmail');
    const editID = document.getElementById('editID')

    editTitle.value = ticket.title;
    editDesc.value = ticket.description;
    editStatus.value = ticket.status;
    editName.value = ticket.name;
    editEmail.value = ticket.email;
    editID.textContent = ticket.id;
    
}

document.getElementById('editTickets').addEventListener('submit', async (event) => {
    event.preventDefault()

    const editForm = document.getElementById('editTickets')
    const editMessage = document.getElementById('editMessage')
    editMessage.textContent = ''
    const editTitle = document.getElementById('editTitle').value;
    const editDesc = document.getElementById('editDesc').value;
    const editStatus = document.getElementById('editStatus').value;
    const editName = document.getElementById('editName').value;
    const editEmail = document.getElementById('editEmail').value;
    const editID = document.getElementById('editID').textContent;

    const validationResponse = ticketValidation(editTitle,editDesc,editStatus,editName,editEmail)
    if(!validationResponse){
        return;
    };

    const ticket = {
        title: editTitle,
        description: editDesc,
        status: editStatus,
        name: editName,
        email: editEmail
    }

    const response = await fetch(`/api/tickets/${Number(editID)}`, {
        method: 'PUT',
        body: JSON.stringify(ticket),
        headers: { 'Content-Type': 'application/json' }
    })

    if(!response.ok){
        editMessage.textContent = 'There was an error when editing the form!'
        editMessage.style.backgroundColor = '#0f0'
        editMessage.style.color = '#000'
        return console.log("There was an error sending the POST request.")
    } else {
        editMessage.textContent = 'Ticket successfully updated'
        editMessage.style.backgroundColor = '#f00'
        editMessage.style.color = '#000'
    }

    editForm.reset()
})

async function allocateFormFill(id, ticketID){
    const response = await fetch('/api/staff');
    if(!response.ok){
        return console.log('There was an error fetching the staff.')
    }

    const staffList = document.getElementById('teamMemberDropdown');

    const staff = await response.json();
    
    const t1Staff = staff.filter(p => p.role == 't1Support');
    const t1Group = document.getElementById('t1SupGroup');
    t1Staff.forEach(member => {
        const memberOption = document.createElement('option')
        memberOption.textContent = member.name;
        memberOption.value = member.id;
        t1Group.append(memberOption);
    })
    console.log(t1Staff)

    const t2Staff = staff.filter(p => p.role == 't2Support');
    const t2Group = document.getElementById('t2SupGroup');
    t2Staff.forEach(member => {
        const memberOption = document.createElement('option')
        memberOption.textContent = member.name;
        memberOption.value = member.id;
        t2Group.append(memberOption);
    })
    console.log(t2Staff)

    const t3Staff = staff.filter(p => p.role == 't3Support');
    const t3Group = document.getElementById('t3SupGroup');
    t3Staff.forEach(member => {
        const memberOption = document.createElement('option')
        memberOption.textContent = member.name;
        memberOption.value = member.id;
        t3Group.append(memberOption);
    })
    console.log(t3Staff)

    const managerStaff = staff.filter(p => p.role == 'manager');
    const managerGroup = document.getElementById('managerGroup');
    managerStaff.forEach(member => {
        const memberOption = document.createElement('option')
        memberOption.textContent = member.name;
        memberOption.value = member.id;
        managerGroup.append(memberOption);
    })
    console.log(managerStaff)

    const otherStaff = staff.filter(p => p.role == 'other');
    const otherGroup = document.getElementById('otherGroup');
    otherStaff.forEach(member => {
        const memberOption = document.createElement('option')
        memberOption.textContent = member.name;
        memberOption.value = member.id;
        otherGroup.append(memberOption);
    })
    console.log(otherStaff)

    

    for (let option of staffList.options) {
        if (Number(option.value) === Number(id)){
            option.selected = true;
            break;
        }
    }

    const titleLbl = document.getElementById('allocatedTitle')
    const descLbl = document.getElementById('allocatedDesc')
    const statusLbl = document.getElementById('allocatedStatus')
    const idLbl = document.getElementById('allocatedTicketID')

    const ticketResponse = await fetch(`/api/tickets/${ticketID}`)
    if(!ticketResponse) return console.log('There was an error fetching that ticket')
    const ticket = await ticketResponse.json()

    titleLbl.textContent = ticket.title;
    descLbl.textContent = ticket.description;
    statusLbl.textContent = ticket.status;
    idLbl.textContent = ticket.id;
}

document.getElementById('allocateSubmitBtn').addEventListener('click', async () => {
    const allocatedStaff = document.getElementById('teamMemberDropdown').value;
    const idLbl = document.getElementById('allocatedTicketID')
    const result = await fetch(`api/ticketAllocation/${idLbl.textContent}`, {
        method: 'PUT',
        body: JSON.stringify({allocated:allocatedStaff}),
        headers: {'Content-Type': 'application/json'}
    })

    if(!result.ok) return console.log("There was an error when updating this entry.");
})


async function displayAllTickets(){
    const response = await fetch('/api/tickets');
    if(!response.ok){
        return console.log("There was an error fetching the tickets")
    }

    const tickets = await response.json()

    const ticketList = document.getElementById('ticketList');
    tickets.forEach((ticket) => {
        const listItem = document.createElement('li');

        listItem.innerHTML=`
        <div>
            <p>---------------</p>
            <p><strong>${ticket.title}</strong></p>
            <p>${ticket.description}</p>
            <p>${ticket.status}</p>
            <p>Allocated Team member: ${ticket.allocated}</p>
            <button id="allocateBtn${ticket.id}" class="btn btn-primary">Allocate a Team member</button>
            <p>${ticket.name}</p>
            <p>${ticket.email}</p>
            <button id="editBtn${ticket.id}" class="btn btn-primary">Edit</button>
            <p>---------------</p>
        </div>
        `
        ticketList.append(listItem);

        const currentEditBtn = document.getElementById(`editBtn${ticket.id}`)
        currentEditBtn.addEventListener('click', () => {
            editTicketFormFill(ticket.id)
        })

        const currentAllocateBtn = document.getElementById(`allocateBtn${ticket.id}`)
        currentAllocateBtn.addEventListener('click', () => {
            allocateFormFill(ticket.allocated, ticket.id)
        })

    });
}

displayAllTickets()
