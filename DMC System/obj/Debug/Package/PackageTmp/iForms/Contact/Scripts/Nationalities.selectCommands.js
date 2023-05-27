
//CountryQID
function selectCountriesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadCountry').removeClass('d-none');


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Countries.asmx/iBas_Countries_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initCountriesCommands(response.d);
                jQuery('#loadCountry').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCountry", "after");
            }
        });


}

function initCountriesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#SelectCountry').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCountry", "after");
        return;
    }

    let countryoption = '<option value="">Select Group</option>\n';
    countryoption += '<optgroup id="optgroupcountryoptions" label="Countries List">\n';

    if (rows.iData.length === 0) {
        countryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CountryName = row["Name"];
        countryoption += '<option value="' + iQID + '">' + CountryName + '</option>\n';
    }
    countryoption += '</optgroup>';
    jQuery('#SelectCountry').append(countryoption);
}
