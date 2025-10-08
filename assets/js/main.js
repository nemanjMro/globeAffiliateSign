$(document).ready(function() {

    $.get("https://restcountries.com/v3.1/all?fields=name,cca2,idd", function(data) {
        data.sort((a, b) => a.name.common.localeCompare(b.name.common));    
        data.forEach(country => {   
            $('#country').append(new Option(country.name.common, country.cca2));
        });
    });

    $('#casino').change(function() {
        var selectedCasino = $(this).val();
        var sufix = ''; 

        if (selectedCasino === '0') {
            sufix = '_casino';
        } else{
            sufix = '_' + selectedCasino;
        }

        $('#username_sufix').attr('placeholder', sufix);
    });
});