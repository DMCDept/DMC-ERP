function SelectContactCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadContact').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//BirthZoneQID
    argument.push('');//MaritalQID
    argument.push('');//ReligionQID
    argument.push('');//NationalityQID
    argument.push('');//MilitaryQID
    argument.push('');//BusinessQID
    argument.push('');//BloodGroupQID
    argument.push('');//JobQID
    argument.push('');//SecondNationalityQID
    argument.push('');//ZoneQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//TemplateQID
    argument.push('');//RepQID
    argument.push('');//Top
    argument.push('[iQID] NOT IN (SELECT [ContactQID] FROM [iEta].[Receivers])');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_CustomersQry";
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
                initContactCommands(response.d);
                jQuery('#loadContact').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectContactQID", "before");
            }
        });


}

function initContactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContactQID", "before");
        return;
    }

    jQuery('#optgroupContactoptions').remove();

    let ContactOption = '<optgroup id="optgroupContactoptions" label="Contact List">\n';

    if (rows.iData.length === 0) {
        ContactOption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactName = row["Name"];
        ContactOption += '<option value="' + iQID + '">' + iUID + '-' + ContactName + '</option>\n';
    }
    ContactOption += '</optgroup>';
    jQuery('#SelectContactQID').append(ContactOption);
}

function SelectActivityCodes() {
    $.ajax(
    {
        type: 'GET',
        dataType: 'json',
        contentType: "application/json; charset=utf-8",
            url: '/iForms/ETA/Scripts/ActivityCodes.json',
        async: false,
        success: function (data) {
            let datastr = JSON.stringify(data);
            initActivityCodes(datastr);
        },
        error: function () {
        }
    });
}

function initActivityCodes(result) {
    let rows = jQuery.parseJSON(result);
    let ActivityCodesOption = '<optgroup id="optgroupActivityCodesoptions" label="Activity Codes List">\n';

    for (z = 0; z < rows.length; ++z) {
        let row = rows[z];
        let code = row["code"];
        let Desc_ar = row["Desc_ar"];
        ActivityCodesOption += '<option value="' + code + '">' + Desc_ar + '</option>\n';
    }
    ActivityCodesOption += '</optgroup>';
    jQuery('#SelectActivityCode').append(ActivityCodesOption);

}

function SelectCountryCodes() {
    $.ajax(
        {
            type: 'GET',
            dataType: 'json',
            contentType: "application/json; charset=utf-8",
            url: '/iForms/ETA/Scripts/CountryCodes.json',
            async: false,
            success: function (data) {
                let datastr = JSON.stringify(data);
                initCountryCodes(datastr);
            },
            error: function () {
            }
        });
}

function initCountryCodes(result) {
    let rows = jQuery.parseJSON(result);
    let CountryCodesOption = '<optgroup id="optgroupCountryCodesoptions" label="Countries List">\n';

    for (z = 0; z < rows.length; ++z) {
        let row = rows[z];
        let code = row["code"];
        let Desc_en = row["Desc_en"];
        let Desc_ar = row["Desc_ar"];
        CountryCodesOption += '<option value="' + code + '">' + Desc_en + ' - '+ Desc_ar + '</option>\n';
    }
    CountryCodesOption += '</optgroup>';
    jQuery('#SelectCountry').append(CountryCodesOption);

}

function SelectCurrencyCodes() {
    $.ajax(
        {
            type: 'GET',
            dataType: 'json',
            contentType: "application/json; charset=utf-8",
            url: '/iForms/ETA/Scripts/CurrencyCodes.json',
            async: false,
            success: function (data) {
                let datastr = JSON.stringify(data);
                initCurrencyCodes(datastr);
            },
            error: function () {
            }
        });
}

function initCurrencyCodes(result) {
    let rows = jQuery.parseJSON(result);
    let CurrencyOption = '<optgroup id="optgroupCurrencyoptions" label="Currencies List">\n';

    for (z = 0; z < rows.length; ++z) {
        let row = rows[z];
        let code = row["code"];
        let Desc_en = row["Desc_en"];
        CurrencyOption += '<option value="' + code + '">' + Desc_en + '</option>\n';
    }
    CurrencyOption += '</optgroup>';
    jQuery('#SelectCurrency').append(CurrencyOption);

}

function SelectGovernorates() {
    $.ajax(
        {
            type: 'GET',
            dataType: 'json',
            contentType: "application/json; charset=utf-8",
            url: '/iForms/ETA/Scripts/Governorates.json',
            async: false,
            success: function (data) {
                let datastr = JSON.stringify(data);
                initGovernorates(datastr);
            },
            error: function () {
            }
        });
}

function initGovernorates(result) {
    let rows = jQuery.parseJSON(result);
    let GovernorateOption = '<optgroup id="optgroupGovernateoptions" label="Governorates List">\n';

    for (z = 0; z < rows.length; ++z) {
        let row = rows[z];
        let code = row["code"];
        let Arabic_Name = row["Arabic_Name"];
        GovernorateOption += '<option value="' + code + '">' + Arabic_Name + '</option>\n';
    }
    GovernorateOption += '</optgroup>';
    jQuery('#SelectGovernate').append(GovernorateOption);

}