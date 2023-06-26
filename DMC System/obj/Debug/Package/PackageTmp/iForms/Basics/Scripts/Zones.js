jQuery(window).ready(
    function () {
        InitZone();
    }
);

//Save
function Zones_Save() {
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

    let iQID = $('#inputhiddenZone').val();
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

    let CountryQID = jQuery('#SelectCountry').val();
    argument.push(CountryQID); //CountryQID 4
    getCountryName(CountryQID);

    var Information = standardDiv.find('#textareaInformation').val();
    argument.push(Information);//Information     5

    var SpatialAddress = standardDiv.find('#inputSpatialAddress').val();
    argument.push(SpatialAddress);//SpatialAddress     6

    let ZoneQID = jQuery('#SelectZone').val();
    argument.push(ZoneQID); //ZoneQID 7
    getZoneName(ZoneQID);
         
    argument.push('');//iLevel    8
    argument.push('');//iSub     9
    argument.push('');//iPath     10
    argument.push('');//iDeleted     11

    argument.push('');//iModify     12

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Bas/Zones.asmx/iBas_Zones_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Bas/Zones.asmx/iBas_Zones_Sp_Upd";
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
                saveTableLocalizations(response.d);
                if (iQID === '') ShowNewZone(response.d);
                else UpdateZoneRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Zone Saved Successfully!', "Success", "#divZones", "before");
                else AlertDissmissalText('Zone Updated Successfully!', "Success", "#divZones", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divZones", "before");
            }
        });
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
                initCountryName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divZones", "before");
            }
        });


}

function initCountryName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divZones", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CountryQID = row["iQID"];
    var CountryQID_Name = row["Name"];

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
                initZoneName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divZones", "before");
            }
        });


}

function initZoneName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divZones", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ZoneQID = row["iQID"];
    var ZoneQID_Name = row["Name"];

    $('#inputhiddenZoneName').val(ZoneQID_Name);
}

function ShowNewZone(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divZones", "before");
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
        var CountryQID = row["CountryQID"];
        var ZoneQID = row["ZoneQID"];
        var iLevel = row["iLevel"];
        var CountryQID_Name = row["CountryQID_Name"];
        var ZoneQID_Name = row["ZoneQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-CountryQID_NameField">' + CountryQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ZoneQID_NameField">' + ZoneQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';
        
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Zones_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Zones_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyZone').prepend(newrowdetails);

}

function UpdateZoneRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenZone').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let Name = row[3];
    let CountryQID = row[4];
    let CountryQID_Name = $('#inputhiddenCountryName').val();
    let ZoneQID = row[7];
    let ZoneQID_Name = $('#inputhiddenZoneName').val();
    let iLevel = row[8];

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-CountryQID_NameField').text(CountryQID_Name);
    UpdRow.find('#' + iQID + '-ZoneQID_NameField').text(ZoneQID_Name);
    UpdRow.find('#' + iQID + '-iLevelField').text(iLevel);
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


    var iQID = $('#inputhiddenZone').val();

    var langArgu = [];

    let ObjectName = '[iBas].[Zones]';
    langArgu.push(ObjectName);//iQID

    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangName = langDiv.find('#inputName').val();
        var LangSpatialAddress = langDiv.find('#inputSpatialAddress').val();
        var LangInformation = langDiv.find('#textareaInformation').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }

        if (LangSpatialAddress !== '') {
            Field = 'SpatialAddress|' + LangSpatialAddress;
            langArgu.push(Field);
        }

        if (LangInformation !== '') {
            Field = 'Information|' + LangInformation;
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Zone Localizations Was Not Saved!', "Danger", "#divZones", "before");
                else AlertDissmissalText('Zone Localizations Saved Successfully!', "Success", "#divZones", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divZones", "before");
            }
        });
}

//Delete
function Zones_Delete() {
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


    let iQID = $('#inputhiddenZone').val();


    argument.push(iQID);//iQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Bas/Zones.asmx/iBas_Zones_Sp_Del";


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
                $('#inputhiddenZone').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Zone, it is Already Used!', "Danger", "#divZones", "before");
                else {
                    Zones_Qry('Search');
                    AlertDissmissalText('Zone Deleted Successfully!', "Warning", "#divZones", "before");
                }
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divZones", "before");
            }
        });

}

function DeleteZone(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divZones", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenZone').val(iQID);

}

//Qry
function Zones_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#ZonesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID 
    argument.push('');//CountryQID 
    argument.push('');//ZoneQID 
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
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
                if (event === 'load') {
                    ShowLanguage(response.d);
                }
                ShowZoneResults(response.d);
                ShowZone(response.d);
                $("#ZonesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divZones", "before");
            }
        });


}

function ShowZoneResults(result) {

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
        AlertDissmissalText(msg, cls, "#divZones", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowZone(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyZone').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divZones", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";
       
    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"]; 
        var iUID = row["iUID"];
        var Name = row["Name"];
        var CountryQID = row["CountryQID"];
        var ZoneQID = row["ZoneQID"];
        var iLevel = row["iLevel"];
        var CountryQID_Name = row["CountryQID_Name"];
        var ZoneQID_Name = row["ZoneQID_Name"];
             


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-CountryQID_NameField">' + CountryQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ZoneQID_NameField">' + ZoneQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Zones_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Zones_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyZone').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBasics", "after");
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
function Zones_View(event, iQID) {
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
    argument.push('');//CountryQID
    argument.push('');//ZoneQID
    
    //let Top = 'Top 1';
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
                if (event === 'ViewCick') {
                    ViewZone(response.d);
                    ViewSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteZone(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divZones", "before");
            }
        });


}

function ViewZone(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divZones", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var Name = row["Name"];
    var CountryQID = row["CountryQID"];
    var Information = row["Information"];
    var SpatialAddress = row["SpatialAddress"];
    var ZoneQID = row["ZoneQID"];
    let iLevel = row["iLevel"];
    let iDeleted = row["iDeleted"];
    var iAccountQID = row["iAccountQID"];
    var CountryQID_Name = row["CountryQID_Name"];
    var ZoneQID_Name = row["ZoneQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenZone').val(iQID);    
    $('#inputhiddenCountryName').val(CountryQID_Name);
    $('#inputhiddenZoneName').val(ZoneQID_Name);

    var standardDiv = jQuery('#DataTabStandard');

    //basictab    
    jQuery('#inputiUID').val(iUID);    
    standardDiv.find('#inputName').val(Name);
    standardDiv.find('#inputSpatialAddress').val(SpatialAddress);
    standardDiv.find('#textareaInformation').val(Information);
   
    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelCountryQID').text(CountryQID);
    jQuery('#labelZoneQID').text(ZoneQID);

    if (iLevel !== "1") {
        $("#SelectZone").removeAttr("disabled");
    }
    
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
        AlertDissmissalText(msg, cls, "#divZones", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CountryQID = row["CountryQID"];
    var CountryQID_Name = row["CountryQID_Name"]; 
    var ZoneQID = row["ZoneQID"];
    var ZoneQID_Name = row["ZoneQID_Name"];

        let countryoption = '<optgroup id="optgroupSelectedcountryoptions" label="Selected Country">\n';
        countryoption += '<option value="' + CountryQID + '">' + CountryQID_Name + '</option>\n';
        countryoption += '</optgroup>';
        jQuery('#SelectCountry').prepend(countryoption);
        jQuery('#SelectCountry').val(CountryQID);
        $("#SelectCountry").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
   

    
        let zoneoption = '<optgroup id="optgroupSelectedzoneoptions" label="Selected Zone">\n';
        zoneoption += '<option value="' + ZoneQID + '">' + ZoneQID_Name + '</option>\n';
        zoneoption += '</optgroup>';
        jQuery('#SelectZone').prepend(zoneoption);
        jQuery('#SelectZone').val(ZoneQID);
        $("#SelectZone").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divZones", "before");
        return;
    }

    let iQID = $('#inputhiddenZone').val();
    let ObjectName = '[iBas].[Zones]';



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

        if (ColumnName === 'SpatialAddress')
            langDiv.find('#inputSpatialAddress').val(DataText);

        if (ColumnName === 'Information')
            langDiv.find('#textareaInformation').val(DataText);

    }


}

//Clear
function clearForm() {
    var basicDataDiv = jQuery('#basictab');
    basicDataDiv.find('#inputiUID').val("");


    jQuery('#SelectCountry').val('');
    $("#SelectCountry").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedcountryoptions").remove();

    jQuery('#SelectZone').val('');
    $("#SelectZone").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedzoneoptions").remove();
    
      
    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");
    standardDiv.find('#inputSpatialAddress').val("");
    standardDiv.find('#textareaInformation').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputName').val('');
        langDiv.find('#inputSpatialAddress').val('');
        langDiv.find('#textareaInformation').val('');
    }
    $('#inputhiddenZone').val('');
}

//init
function InitZone() {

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
                Zones_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

