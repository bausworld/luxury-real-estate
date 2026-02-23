document.addEventListener('DOMContentLoaded', function() {
    const propertyForm = document.getElementById('property-form');
    const propertyList = document.getElementById('property-list');

    // Fetch properties from the backend
    function fetchProperties() {
        fetch('/api/properties')
            .then(response => response.json())
            .then(data => {
                propertyList.innerHTML = '';
                data.forEach(property => {
                    const listItem = document.createElement('li');
                    listItem.textContent = `${property.name} - ${property.price}`;
                    propertyList.appendChild(listItem);
                });
            })
            .catch(error => console.error('Error fetching properties:', error));
    }

    // Add a new property
    propertyForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const formData = new FormData(propertyForm);
        const propertyData = Object.fromEntries(formData.entries());

        fetch('/api/properties', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(propertyData),
        })
        .then(response => response.json())
        .then(data => {
            console.log('Property added:', data);
            fetchProperties(); // Refresh the property list
            propertyForm.reset(); // Clear the form
        })
        .catch(error => console.error('Error adding property:', error));
    });

    // Initial fetch of properties
    fetchProperties();
});