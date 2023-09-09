jQuery(window).ready(
    function () {
        InitLocations();
    }
);

//Save
function Locations_Save() {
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

    let iQID = $('#inputhiddenLocations').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID   0
        event = 'Insert';
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
        event = 'Update';
    }

    var standardDiv = jQuery('#DataTabStandard');

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    2

    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name     3

    let LocationQID = jQuery('#SelectLocation').val();
    //if (LocationQID === 'Load')
    //    LocationQID = '';
    argument.push(LocationQID);//LocationQID    4
    getLocationName(LocationQID);

    let CountryQID = jQuery('#SelectCountry').val();
    //if (CountryQID === 'Load')
    //    CountryQID = '';
    argument.push(CountryQID);//CountryQID    5
    getCountryName(CountryQID);

    let ZoneQID = jQuery('#SelectZone').val();
    //if (ZoneQID === 'Load')
    //    ZoneQID = '';
    argument.push(ZoneQID);//ZoneQID    6
    getZoneName(ZoneQID);

    argument.push('');//iLevel     7
    argument.push('');//iSub     8
    argument.push('');//iPath     9


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Upd";
    }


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
               // saveTableLocalizations(response.d);
                if (iQID === '') ShowNewLocation(response.d);
                else UpdateLocationRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Location Saved Successfully!', "Success", "#divLocations", "before");
                else AlertDissmissalText('Location Updated Successfully!', "Success", "#divLocations", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divLocations", "before");
            }
        });
}

function ShowNewLocation(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLocations", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var LocationQID_Name = row["LocationQID_Name"];
        var ZoneQID_Name = row["ZoneQID_Name"];
        var CountryQID_Name = row["CountryQID_Name"];
        //var iLevel = row["iLevel"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';        
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-CountryQID_NameField">' + CountryQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ZoneQID_NameField">' + ZoneQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-LocationQID_NameField">' + LocationQID_Name + '</td>';
        
       // newrowdetails += '<td class="align-middle text-center" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Locations_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Locations_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyLocations').prepend(newrowdetails);

}

function UpdateLocationRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenLocations').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let Name = row[3];
    let LocationQID = row[4];    
    let ZoneQID = row[6];    
    let CountryQID = row[5];    
    //if (LocationQID !== '')
    //    
    let LocationQID_Name = $('#inputhiddenLocationsName').val();
    let ZoneQID_Name = $('#inputhiddenZoneName').val();
    let CountryQID_Name = $('#inputhiddenCountryName').val();
   // let iLevel = row[7];

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);    
    UpdRow.find('#' + iQID + '-CountryQID_NameField').text(CountryQID_Name);
    UpdRow.find('#' + iQID + '-ZoneQID_NameField').text(ZoneQID_Name);
    UpdRow.find('#' + iQID + '-LocationQID_NameField').text(LocationQID_Name);
    //UpdRow.find('#' + iQID + '-iLevelField').text(iLevel);

}

function getLocationName(LocationQID) {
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
    argument.push(LocationQID);//iQID
    argument.push('');//LocationQID
    argument.push('');//CountryQID
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Qry";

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
                initLocationName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectLocation", "before");
            }
        });


}

function initLocationName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectLocation", "before");
        return;
    }

    var stringRow = JSON.stringify(rows.iData[0]);
    var row = JSON.parse(stringRow);


    let LocationQID = row["iQID"];
    let LocationQID_Name = row["Name"];

    $('#inputhiddenLocationsName').val(LocationQID_Name);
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
                initLocationName(response.d);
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

    var stringRow = JSON.stringify(rows.iData[0]);
    var row = JSON.parse(stringRow);


    let CountryQID = row["iQID"];
    let CountryQID_Name = row["Name"];

    $('#inputhiddenCountryName').val(CountryQID_Name);
}

function getZoneName(ZoneQID) {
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
    argument.push(ZoneQID);//iQID
    argument.push('');//CountryQID
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Zones.asmx/iBas_Zones_Sp_Qry";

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
                initLocationName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectZone", "before");
            }
        });


}

function initZoneName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectZone", "before");
        return;
    }

    var stringRow = JSON.stringify(rows.iData[0]);
    var row = JSON.parse(stringRow);


    let ZoneQID = row["iQID"];
    let ZoneID_Name = row["Name"];

    $('#inputhiddenZoneName').val(ZoneID_Name);
}

function saveTableLocalizations(result) {
    var rows = JSON.parse(result);

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var iQID = $('#inputhiddenLocations').val();

    var langArgu = [];

    let ObjectName = '[iHrE].[Locations]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangName = langDiv.find('#inputName').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }

    }

    var data = { Credential: arr, Data: langArgu };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/Save";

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
                let SaveResponse = response.d;
                if (SaveResponse.includes('0')) AlertDissmissalText('Location Localizations Was Not Saved!', "Danger", "#divLocations", "before");
                else AlertDissmissalText('Location Localizations Saved Successfully!', "Success", "#divLocations", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divLocations", "before");
            }
        });
}

//Delete
function Locations_Delete() {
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


    let iQID = $('#inputhiddenLocations').val();

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Del";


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
                let SaveResponse = response.d;
                $('#inputhiddenLocations').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Location, it is Already Used!', "Danger", "#divLocations", "before");
                else {
                    Locations_Qry('Search');
                    AlertDissmissalText('Location Deleted Successfully!', "Warning", "#divLocations", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divLocations", "before");
            }
        });

}

function DeleteLocations(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLocations", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenLocations').val(iQID);

}

//Qry
function Locations_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#LocationsLoad").removeClass(["d-none"]);
    
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    argument.push('');//LocationQID
    argument.push('');//CountryQID
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Qry";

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
                if (event === 'load') {
                    ShowLanguage(response.d);
                }
                ShowLocationResults(response.d);
                ShowLocations(response.d);
                $("#LocationsLoad").addClass(["d-none"]);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divLocations", "before");
            }
        });


}

function ShowLocationResults(result) {

    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLocations", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowLocations(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyLocations').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLocations", "before");
        return;
    }

    if (rows.iData.length !== 0) {
        $("#SelectLocation").removeAttr("disabled");
    }

    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var LocationQID_Name = row["LocationQID_Name"];
        var CountryQID_Name = row["CountryQID_Name"];
        var ZoneQID_Name = row["ZoneQID_Name"];
        //var iLevel = row["iLevel"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';        
        rowdetails += '<td class="align-middle" id ="' + iQID + '-CountryQID_NameField">' + CountryQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ZoneQID_NameField">' + ZoneQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-LocationQID_NameField">' + LocationQID_Name + '</td>';
       // rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Locations_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Locations_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';        
    }
    $('#tbodyLocations').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divLocations", "before");
        return;
    }

    let inputlang = '';



    for (il = 0; il < rows.iDataLang.length; ++il) {
        let lang = '';
        let langContent = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        if (inputlang !== '')
            inputlang += ',';


        var langlink = '';
        langlink = LanguageList.replace('>Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageClass"', '"' + Class + '"');
        langlink = langlink.replace('#DataTabStandard', "#" + NodeName.toLowerCase() + 'DataTab');

        var langtab = '';
        langtab = LanguageContent.replace('id="DataTabStandard"', 'id="' + NodeName.toLowerCase() + 'DataTab"');

        lang = lang + langlink;
        jQuery('#ulLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabContent').append(langContent);
        inputlang += NodeName;
    }


    $('#inputhiddenLangs').val(inputlang);
    $("#langdefLbl").eq(0).addClass(["active"]);
    $("#DataTabStandard").addClass(["active"]);

}

//View
function Locations_View(event, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];


    argument.push(iQID);//iQID
    argument.push('');//LocationQID
    argument.push('');//CountryQID
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Qry";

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
                if (event === 'ViewCick') {
                    ViewLocations(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteLocations(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divLocations", "before");
            }
        });


}

function ViewLocations(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLocations", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let LocationQID = row["LocationQID"];
    let iLevel = row["iLevel"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let LocationQID_Name = row["LocationQID_Name"];
    let ZoneQID_Name = row["ZoneQID_Name"];
    let CountryQID_Name = row["CountryQID_Name"];



    let EmptyLbl = 'This Field Is Empty';

    if (iLevel !== "1") {
        $("#SelectLocation").removeAttr("disabled");
    }

    $('#inputhiddenLocationsName').val(LocationQID_Name);
    $('#inputhiddenLocations').val(iQID);

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');

    //basictab
    standardDiv.find('#inputName').val(Name);
    basicDiv.find('#inputiUID').val(iUID);

    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelLocationQID').text(LocationQID);
    if (LocationQID === '')
        jQuery('#labelLocationQID').text(EmptyLbl);

    //trackingtab
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLocations", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let LocationQID = row["LocationQID"];
    let LocationQID_Name = row["LocationQID_Name"];
    let CountryQID = row["CountryQID"];
    let CountryQID_Name = row["CountryQID_Name"];
    let ZoneQID = row["ZoneQID"];
    let ZoneQID_Name = row["ZoneQID_Name"];

    if (LocationQID !== '') {
        let joboption = '<optgroup id="optgroupSelectedjoboption" label="Selected Job">\n';
        joboption += '<option value="' + LocationQID + '">' + LocationQID_Name + '</option>\n';
        joboption += '</optgroup>';
        jQuery('#SelectLocation').prepend(joboption);
        jQuery('#SelectLocation').val(LocationQID);
        $("#SelectLocation").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }

    if (CountryQID !== '') {
        let countryoption = '<optgroup id="optgroupSelectedcountryoption" label="Selected Country">\n';
        countryoption += '<option value="' + CountryQID + '">' + CountryQID_Name + '</option>\n';
        countryoption += '</optgroup>';
        jQuery('#SelectCountry').prepend(countryoption);
        jQuery('#SelectCountry').val(CountryQID);
        $("#SelectCountry").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }

    if (ZoneQID !== '') {
        let zoneoption = '<optgroup id="optgroupSelectedzoneoption" label="Selected Zone">\n';
        zoneoption += '<option value="' + ZoneQID + '">' + ZoneQID_Name + '</option>\n';
        zoneoption += '</optgroup>';
        jQuery('#SelectZone').prepend(zoneoption);
        jQuery('#SelectZone').val(ZoneQID);
        $("#SelectZone").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLocations", "before");
        return;
    }

    let JobiQID = $('#inputhiddenLocations').val();
    let ObjectName = '[iHrE].[Locations]';



    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {

        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        var ColumnName = row["ColumnName"];
        var DataText = row["DataText"];
        var LanguageCultureQID_iUID = row["LanguageCultureQID_iUID"];

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DataTab');
        
        if (ColumnName === 'Name')
            langDiv.find('#inputName').val(DataText);

    }


}

//Clear
function clearForm() {
    jQuery('#inputiUID').val('');

    jQuery('#SelectLocation').val('');
    $("#SelectLocation").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedjoboption").remove();

    jQuery('#SelectCountry').val('');
    $("#SelectCountry").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedcountryoption").remove();

    jQuery('#SelectZone').val('');
    $("#SelectZone").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedzoneoption").remove();

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        langDiv.find('#inputName').val('');
    }

    $('#inputhiddenLocationsName').val('');
    $('#inputhiddenZoneName').val('');
    $('#inputhiddenLocations').val('');
}

//init
function InitLocations() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
    $.ajax(
        {
            type: "POST",
            url: url,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                Locations_Qry('load');
                jQuery('#divShowProgress').remove();
                selectZoneCommands();
                selectLocationCommands();
                selectCountryCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

