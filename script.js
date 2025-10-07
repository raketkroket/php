function showForm(formId) {//functie om form te laten zien
    document.querySelectorAll(".form-box").forEach(form => form.classList.remove("active")); //alle forms worden verborgen
    document.getElementById(formId).classList.add("active"); //alleen de form die matcht met de id wordt laten zien
    
}