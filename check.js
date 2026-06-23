let basePrice = 6000;
let totalPrice = basePrice;

let priceElements = document.querySelectorAll('.price');

priceElements.forEach(priceElement => {
    let textContent = priceElement.textContent;
    let price = Number(textContent.match(/Price: (\d+)/)[1]);

    let addButton = priceElement.querySelector('.add-btn');
    addButton.addEventListener('click', () => {
        totalPrice += price;
        let totalPaymentAmount = document.getElementById('total-payment-amount');
        totalPaymentAmount.textContent = totalPrice;
    });
});

setTimeout(() => {
    const items = document.querySelectorAll('.menu-item');
    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('show'); // إضافة class show
        }, index * 500);
    });
}, 1000);

// ! جزء الدفع
const section2Button = document.querySelector('.btn1s1'); // زر Get Started
const section4Button = document.querySelector('.btn2s1'); // زر Learn More

section2Button.addEventListener('click', (event) => {
    event.preventDefault(); // منع التحميل 
    document.getElementById('section2-btn').scrollIntoView({ behavior: 'smooth' });
});

section4Button.addEventListener('click', (event) => {
    event.preventDefault(); // منع التحميل 
    document.getElementById('section4-btn').scrollIntoView({ behavior: 'smooth' });
});

function selectMethod(method) {
    document.querySelector('.payment-details').style.display = 'block';

    document.querySelectorAll('.details').forEach(function (detail) {
        detail.classList.remove('active');
    });

    document.getElementById(method + '-details').classList.add('active');
}

function validateInput(regex, value) {
    return regex.test(value);
}

function savePaymentDetails() {
    const nameField = document.getElementById('visa-name') || document.getElementById('master-name');
    const numberField = document.getElementById('visa-number') || document.getElementById('master-number');
    const expiryField = document.getElementById('visa-expiry') || document.getElementById('master-expiry');
    const cvvField = document.getElementById('visa-cvv') || document.getElementById('master-cvv');

    // !مسدج الايرور 
    const errorMessageDiv = nameField.id.includes('visa') ? document.getElementById('visa-error-message') : document.getElementById('master-error-message');
    const errorText = errorMessageDiv.querySelector('.error-text');

    const nameRegex = /^[a-zA-Z\s]+$/; // User name (letters only)
    const cardRegex = /^\d{4}\s\d{4}\s\d{4}\s\d{4}$/; // Card number
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/; // Card expiry date (MM/YY)
    const cvvRegex = /^\d{3}$/; // CVV (3 digits)

    let valid = true;
    errorMessageDiv.style.display = 'none'; // Hide error message initially

    if (!validateInput(nameRegex, nameField.value)) {
        errorText.textContent = "Invalid name.";
        errorMessageDiv.style.display = 'block';
        valid = false;
    }
    if (!validateInput(cardRegex, numberField.value)) {
        errorText.textContent = "Invalid card number.";
        errorMessageDiv.style.display = 'block';
        valid = false;
    }
    if (!validateInput(expiryRegex, expiryField.value)) {
        errorText.textContent = "Invalid expiry date.";
        errorMessageDiv.style.display = 'block';
        valid = false;
    }
    if (!validateInput(cvvRegex, cvvField.value)) {
        errorText.textContent = "Invalid CVV.";
        errorMessageDiv.style.display = 'block';
        valid = false;
    }

    if (valid) {
        const paymentDetails = {
            name: nameField.value,
            number: numberField.value,
            expiry: expiryField.value,
            cvv: cvvField.value
        };

        // تخزين البيانات في Local Storage  
        localStorage.setItem('paymentDetails', JSON.stringify(paymentDetails));
        alert("Payment details saved successfully!");

        // مسح البيانات من الحقول
        nameField.value = '';
        numberField.value = '';
        expiryField.value = '';
        cvvField.value = '';
    }

    location.assign("./checkout.html");
}

const submitButtons = document.querySelectorAll('.submit-button');
submitButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default button loading
        savePaymentDetails();
    });
});

const cancelButtons = document.querySelectorAll('.cancel-button');
cancelButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default button loading
        const form = button.closest('form');
        form.reset(); // Clear form fields
        const errorMessageDiv = form.querySelector('.error-message');
        if (errorMessageDiv) {
            errorMessageDiv.style.display = 'none'; // Hide error message
        }
    });
});
// ! اضافه البايانات
// // جلب بيانات الوجبات من ملف JSON
fetch('activities.json')
    .then(response => response.json())
    .then(activities => {
        const menuContainer = document.getElementById('menu-container');
        // ! بيبتدي ياخد البيانات من الفايل بتاع الjson
        activities.forEach(activity => {
            const activityDiv = document.createElement('div');
            activityDiv.classList.add('free', 'menu-item');

            activityDiv.innerHTML = `
                <img src="${activity.image}" alt="${activity.name}">
                <div class="contact">
                    <h2>${activity.name}</h2>
                    <p>${activity.description}</p>
                    <p>Visiting Time: ${activity.visitingTime}</p>
                    <p>
                        Rating: 
                        <span class="stars">${'★'.repeat(activity.rating)}</span>
                        <span class="stars inactive">${'☆'.repeat(5 - activity.rating)}</span>
                    </p>
                </div>
            `;

            menuContainer.appendChild(activityDiv);
        });
    })
    .catch(error => console.error('Error fetching the JSON data:', error));