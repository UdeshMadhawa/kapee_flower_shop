const container = document.getElementById('product-container');

// function for rendering product
function renderProductGrid(productsArray, containerId) {
    const container = document.getElementById(containerId);
    
    if (!container) return; 

    let output = '';

    productsArray.forEach(item => {
        let badgeTag = item.badge ? `<div class="custom-badge">${item.badge}</div>` : '';
        
        let priceTag = `<span class="product-price">${item.price}</span>`;
        if (item.oldPrice) {
            priceTag += `<small class="text-muted text-decoration-line-through ms-2">${item.oldPrice}</small>`;
        }

        // HTML card component eka ehemama thiyenawa
        output += `
            <div class="col-12 col-md-6 col-lg-3">
                <div class="card custom-card h-100">
                    <div class="card-img-wrapper">
                        ${badgeTag}
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="card-body text-center mt-2">
                        <div class="stars">
                            <i class="bi bi-star-fill"></i>
                            <i class="bi bi-star-fill"></i>
                            <i class="bi bi-star-fill"></i>
                            <i class="bi bi-star-fill"></i>
                            <i class="bi bi-star-fill"></i>
                        </div>
                        <h6 class="fw-bold mb-2">${item.name}</h6>
                        <div>${priceTag}</div>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = output;
}
//function for rendering fetures
function loadFeatures() {
    const featuresContainer = document.getElementById('features-container');
    let featuresHTML = '';

    featuresList.forEach(feature => {
        
        featuresHTML += `
            <div class="col-6 col-lg-3">
                <div class="feature-box">
                    <i class="bi ${feature.icon} ${feature.colorClass} display-6 mb-3"></i>
                    <h6 class="fw-bold mb-1">${feature.title}</h6>
                    <p class="text-muted small mb-0">${feature.desc}</p>
                </div>
            </div>
        `;
    });

    featuresContainer.innerHTML = featuresHTML;
}
/*function for rendering team member*/ 
function loadExperts() {
    const expertsContainer = document.getElementById('experts-container');
    if (!expertsContainer) return;

    let expertsHTML = '';

    expertsList.forEach(expert => {
        expertsHTML += `
            <div class="col-12 col-sm-6 col-md-3">
                <div class="expert-card p-3">
                    <img src="${expert.image}" alt="${expert.name}" class="rounded-circle mb-3 shadow-sm" style="width: 160px; height: 160px; object-fit: cover;">
                    <h5 class="fw-bold mb-1">${expert.name}</h5>
                    <p class="text-muted small mb-3">${expert.role}</p>
                    
                    <div class="text-danger fs-5">
                        <i class="bi bi-facebook mx-2 cursor-pointer" style="cursor: pointer;"></i>
                        <i class="bi bi-twitter mx-2 cursor-pointer" style="cursor: pointer;"></i>
                        <i class="bi bi-instagram mx-2 cursor-pointer" style="cursor: pointer;"></i>
                    </div>
                </div>
            </div>
        `;
    });

    expertsContainer.innerHTML = expertsHTML;
}

function loadBlogs() {
    // Oya HTML eke dapu ID eka 'blogs-container' nisa, api ekama methanadi gannawa
    const container = document.getElementById('blogs-container');
    if (!container) return; // ID eka nathtnam nathara karanawa (Safety check)

    let output = '';

    blogList.forEach(blog => {
        output += `
            <div class="col-12 col-md-4">
                <div class="card h-100 border-0 shadow-sm text-start">
                    <img src="${blog.image}" class="card-img-top" alt="${blog.title}" style="height: 240px; object-fit: cover;">
                    <div class="card-body mt-3 px-0">
                        <small class="text-danger fw-bold">${blog.date}</small>
                        <h5 class="fw-bold mt-2 mb-3 playfair-title">${blog.title}</h5>
                        <p class="text-muted mb-4">${blog.desc}</p>
                        <a href="#" class="text-dark fw-bold text-decoration-none border-bottom border-dark pb-1">READ MORE</a>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = output;
}
// when webpage load , call function
document.addEventListener('DOMContentLoaded', () =>{
    renderProductGrid(productsList, 'product-container');
    renderProductGrid(featuredList, 'featured-container');
    loadFeatures();
    loadExperts();
    loadBlogs();
});
