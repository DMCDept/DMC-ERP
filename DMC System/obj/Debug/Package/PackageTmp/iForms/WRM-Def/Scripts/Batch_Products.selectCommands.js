 
//VendorQID 
function selectVendorCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let vendor = jQuery('#SelectVendor').val();

    if (vendor !== 'Load') {
        return;
    }

    jQuery('#loadVendorOption').remove();

    $("#loadVendor").removeClass(["d-none"]);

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
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [Name] ASC');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_VendorsQry";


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
                initVendorCommands(response.d);
                jQuery('#loadVendor').addClass(["d-none"]);
                jQuery('#reqVendorQIDLbl').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectVendor", "before");
            }
        });


}

function initVendorCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectVendor", "before");
        return;
    }

    let vendoroption = '<optgroup id="optgroupvendoroptions" label="Vendor List">\n';

    if (rows.iData.length === 0) {
        vendoroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let VendorName = row["Name"];
        vendoroption += '<option value="' + iQID + '">' + VendorName + '</option>\n';
    }
    vendoroption += '</optgroup>';
    jQuery('#SelectVendor').append(vendoroption);
} 

function getVendorName(VendorQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    if (VendorQID === 'Load' || VendorQID === '')
        return;
    argument.push(VendorQID);//iQID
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
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [Name] ASC');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_VendorsQry";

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
                initVendorName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectVendor", "before");
            }
        });


}

function initVendorName(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContact", "before");
        return;
    } 

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let VendorName = row["Name"];
    $('#inputhiddenVendorQID_Name').val(VendorName);

}

//CountryQID
function selectCountryCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let country = jQuery('#SelectCountry').val();

    if (country !== 'Load') {
        return;
    }

    jQuery('#loadCountryOption').remove();

    $("#loadCountry").removeClass(["d-none"]);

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
    argument.push('');//Keyword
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
                initCountryCommands(response.d);
                jQuery('#loadCountry').addClass(["d-none"]);
                jQuery('#reqCountryQIDLbl').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCountry", "before");
            }
        });


}

function initCountryCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCountry", "before");
        return;
    }

    let countryoption = '<optgroup id="optgroupcountryoptions" label="Country List">\n';

    if (rows.iData.length === 0) {
        countryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CountryName = row["Name"];
        countryoption += '<option value="' + iQID + '">' + CountryName + '</option>\n';
    }
    countryoption += '</optgroup>';
    jQuery('#SelectCountry').append(countryoption);
}

function getCountryName(CountryQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    if (CountryQID === 'Load' || CountryQID === '')
        return;
    argument.push(CountryQID);//iQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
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
                initCountryName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCountry", "before");
            }
        });


}

function initCountryName(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCountry", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let CountryName = row["Name"];
    $('#inputhiddenCountryName').val(CountryName);

}

////CopySID
//function selectCopyCommands() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    let copy = jQuery('#SelectCopy').val();

//    if (copy !== 'Load') {
//        return;
//    }

//    jQuery('#loadCopyOption').remove();

//    $("#loadCopy").removeClass(["d-none"]);

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];

//    //let ProductQID = jQuery('#SelectProduct').val();
//    //argument.push(ProductQID);//ProductQID

//    argument.push('');//ProductQID
//    argument.push('');//SID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [SID] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Product_Copies.asmx/iWrm_Product_Copies_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initCopyCommands(response.d);
//                jQuery('#loadCopy').addClass(["d-none"]);
//                jQuery('#reqCopySIDLbl').addClass(["d-none"]);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectCopy", "before");
//            }
//        });


//}

//function initCopyCommands(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectCopy", "before");
//        return;
//    }

//    let copyoption = '<optgroup id="optgroupcopyoptions" label="Copy List">\n';

//    if (rows.iData.length === 0) {
//        copyoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let ProductQID = row["ProductQID"];
//        let SID = row["SID"];
//        let CopyName = row["ProductQID_Name"];
//        copyoption += '<option value="' + SID + '">' + CopyName + '</option>\n';
//    }
//    copyoption += '</optgroup>';
//    jQuery('#SelectCopy').append(copyoption);
//}

//function getOriginNumber(CopySID) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];

//    if (CopySID === 'Load' || CopySID === '')
//        return;

//    var Argus = CopySID.split(',', 2);
//    let ProductQID = Argus[0];
//    let SID = Argus[1];


//    argument.push(ProductQID);//ProductQID
//    argument.push(SID);//SID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Product_Copies.asmx/iWrm_Product_Copies_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initOriginNumber(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectCopy", "before");
//            }
//        });


//}

//function initOriginNumber(result) {
//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectCopy", "before");
//        return;
//    }

//    let stringRow = JSON.stringify(rows.iData[0]);
//    let row = JSON.parse(stringRow);

//    let ProductQID = row["ProductQID"];
//    let SID = row["SID"];
//    let OriginNumber = row["OriginNumber"];
//    $('#inputOriginNumber').val(OriginNumber);

//}
////ValueQID
//function selectValueCommands() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    let value = jQuery('#SelectValue').val();

//    if (value !== 'Load') {
//        return;
//    }

//    jQuery('#loadValueOption').remove();

//    $("#loadValue").removeClass(["d-none"]);

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];
//    argument.push('');//iQID
//    argument.push('');//ExtensionQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [Name] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initValueCommands(response.d);
//                jQuery('#loadValue').addClass(["d-none"]);
//                jQuery('#reqValueQIDLbl').addClass(["d-none"]);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectValue", "before");
//            }
//        });


//}

//function initValueCommands(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectValue", "before");
//        return;
//    }

//    let valueoption = '<optgroup id="optgroupvalueoptions" label="Value List">\n';

//    if (rows.iData.length === 0) {
//        valueoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let ValueName = row["Name"];
//        valueoption += '<option value="' + iQID + '">' + ValueName + '</option>\n';
//    }
//    valueoption += '</optgroup>';
//    jQuery('#SelectValue').append(valueoption);
//}

//function getSeries(ValueQID) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];
//    if (ValueQID === 'Load' || ValueQID === '')
//        return;
//    argument.push(ValueQID);//iQID
//    //let ExtensionQID = $('#inputhiddenExtention').val();
//    //argument.push(ExtensionQID);//ExtensionQID
//    argument.push('');//ExtensionQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [Name] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initValueSeries(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectValue", "before");
//            }
//        });


//}

//function initValueSeries(result) {
//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectProduct", "before");
//        return;
//    }

//    let stringRow = JSON.stringify(rows.iData[0]);
//    let row = JSON.parse(stringRow);

//    let iQID = row["iQID"];
//    let Series = row["Series"];
//    $('#inputValueSeries').val(Series);

//}