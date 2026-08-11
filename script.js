function openQueryForm() {

    document.getElementById("supplierPage")
        .classList.add("hidden");

    document.getElementById("queryPage")
        .classList.remove("hidden");
}


function showSuppliers() {

    document.getElementById("supplierPage")
        .classList.remove("hidden");

    document.getElementById("queryPage")
        .classList.add("hidden");

    document.getElementById("statusPage")
        .classList.add("hidden");
}


function viewStatus() {

    document.getElementById("supplierPage")
        .classList.add("hidden");

    document.getElementById("statusPage")
        .classList.remove("hidden");
}


function submitQuery(event) {

    event.preventDefault();

    alert("Query submitted successfully!");

    document.getElementById("queryPage")
        .classList.add("hidden");

    document.getElementById("statusPage")
        .classList.remove("hidden");
}