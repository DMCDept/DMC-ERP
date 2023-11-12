jQuery(window).ready(
    function () {
        InitSeasons();
    }
);

//Save
function Seasons_Save() {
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

    let iQID = $('#inputhiddenSeasons').val();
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

    let Name = jQuery('#inputName').val();
    argument.push(Name);//Name    3

    let FromDate = jQuery('#inputFromDate').val();
    argument.push(FromDate);//FromDate     4

    let ToDate = jQuery('#inputToDate').val();
    argument.push(ToDate);//ToDate     5
        
    let SeasonQID = jQuery('#SelectSeason').val();
    argument.push(SeasonQID); //SeasonQID 6
    getSeasonName(SeasonQID);

    var Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     7

    let YearQID = jQuery('#SelectYear').val();
    argument.push(YearQID); //YearQID 8
    getYearName(YearQID);

   
    argument.push('');//iLevel     9
    argument.push('');//iSub     10
    argument.push('');//iPath     11
    argument.push('');//iDeleted     12

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Seasons.asmx/iWrm_Seasons_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Seasons.asmx/iWrm_Seasons_Sp_Upd";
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
                //saveTableLocalizations(response.d);
                if (iQID === '') ShowNewSeasons(response.d);
                else UpdateSeasonsRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Season Saved Successfully!', "Success", "#divSeasons", "before");
                else AlertDissmissalText('Season Updated Successfully!', "Success", "#divSeasons", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSeasons", "before");
            }
        });
}

function getSeasonName(SeasonQID) {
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
    argument.push(SeasonQID);//iQID
    argument.push('');//SeasonQID
    argument.push('');//YearQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Seasons.asmx/iWrm_Seasons_Sp_Qry";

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
                initSeasonName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSeasons", "before");
            }
        });


}

function initSeasonName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSeasons", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var SeasonQID = row["iQID"];
    var SeasonQID_Name = row["SeasonQID_Name"];

    $('#inputhiddenSeasonName').val(SeasonQID_Name);
}

function getYearName(YearQID) {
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
    argument.push(YearQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Years.asmx/iWrm_Warehouse_Years_Sp_Qry";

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
                initYearName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSeasons", "before");
            }
        });


}

function initYearName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSeasons", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var YearQID = row["iQID"];
    var YearQID_Name = row["YearQID_Name"];

    $('#inputhiddenYearName').val(YearQID_Name);
}

function ShowNewSeasons(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSeasons", "before");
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
        var SeasonQID = row["SeasonQID"];
        var YearQID = row["YearQID"];
        var iLevel = row["iLevel"];
       var SeasonQID_Name = row["SeasonQID_Name"];
        var YearQID_Name = row["YearQID_Name"];
        
        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-SeasonQID_NameField">' + SeasonQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-YearQID_NameField">' + YearQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';

        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Seasons_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Seasons_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodySeasons').prepend(newrowdetails);

}

function UpdateSeasonsRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenSeasons').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var iUID = row[2];
    let Name = row[3];
    let SeasonQID = row[6];
    let SeasonQID_Name = $('#inputhiddenSeasonName').val();
    let YearQID = row[8];
    let YearQID_Name = $('#inputhiddenYearName').val();
    let iLevel = row[9];
        

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-SeasonQID_NameField').text(SeasonQID_Name);
    UpdRow.find('#' + iQID + '-YearQID_NameField').text(YearQID_Name);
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


    var iQID = $('#inputhiddenSeasons').val();


    var langArgu = [];

    let ObjectName = '[iWrm].[Seasons]';
    langArgu.push(ObjectName);//ObjectName


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        
        var LangName = langDiv.find('#inputName').val();
        var LangDescription = langDiv.find('#textareaDescription').val();
        
        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }
        if (LangDescription !== '') {
            Field = 'Description|' + LangDescription;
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Season Localizations Was Not Saved!', "Danger", "#divSeasons", "before");
                else AlertDissmissalText('Season Localizations Saved Successfully!', "Success", "#divSeasons", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSeasons", "before");
            }
        });
}

//Delete
function Seasons_Delete() {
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


    iQID = $('#inputhiddenSeasons').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Seasons.asmx/iWrm_Seasons_Sp_Del";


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
                $('#inputhiddenSeasons').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Season, it is Already Used!', "Danger", "#divSeasons", "before");
                else {
                    Seasons_Qry('Search');
                    AlertDissmissalText('Season Deleted Successfully!', "Warning", "#divSeasons", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSeasons", "before");
            }
        });

}

function DeleteSeasons(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSeasons", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenSeasons').val(iQID);

}

//Qry
function Seasons_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#SeasonsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID
    argument.push('');//SeasonQID
    argument.push('');//YearQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Seasons.asmx/iWrm_Seasons_Sp_Qry";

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
                ShowSeasonsResults(response.d);
                ShowSeasons(response.d);
                $("#SeasonsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSeasons", "before");
            }
        });


}

function ShowSeasonsResults(result) {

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
        AlertDissmissalText(msg, cls, "#divSeasons", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

} 

function ShowSeasons(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodySeasons').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSeasons", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    if (rows.iData.length !== 0) {
        $("#SelectSeason").removeAttr("disabled");
    }

    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var SeasonQID = row["SeasonQID"];
        var YearQID = row["YearQID"];
        var iLevel = row["iLevel"];
        var SeasonQID_Name = row["SeasonQID_Name"];
        var YearQID_Name = row["YearQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-SeasonQID_NameField">' + SeasonQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-YearQID_NameField">' + YearQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Seasons_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Seasons_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodySeasons').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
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
function Seasons_View(event, iQID) {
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
    argument.push('');//SeasonQID
    argument.push('');//YearQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Seasons.asmx/iWrm_Seasons_Sp_Qry";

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
                    ViewSeasons(response.d);
                    ViewSelectCommands(response.d);
                   // viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteSeasons(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSeasons", "before");
            }
        });


}

function ViewSeasons(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSeasons", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var Name = row["Name"];
    var FromDate = row["FromDate"];
    var ToDate = row["ToDate"];
    var SeasonQID = row["SeasonQID"];
    var Description = row["Description"];
    var YearQID = row["YearQID"];
    var iLevel = row["iLevel"];
    var iAccountQID = row["iAccountQID"];
    var SeasonQID_Name = row["SeasonQID_Name"];
    var YearQID_Name = row["YearQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenSeasons').val(iQID);
    $('#inputhiddenSeasonName').val(SeasonQID_Name);
    $('#inputhiddenYearName').val(YearQID_Name);

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');

    //basictab    
    basicDiv.find('#inputiUID').val(iUID);

    $("#inputFromDate").val(FromDate);
    $("#inputFromDate").on('dp.change', function (e) {
        $(this).val(FromDate);
    });

    $("#inputToDate").val(ToDate);
    $("#inputToDate").on('dp.change', function (e) {
        $(this).val(ToDate);
    });

    standardDiv.find('#inputName').val(Name);
    standardDiv.find('#textareaDescription').val(Description);
       
    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelSeasonQID').text(SeasonQID);
    jQuery('#labelYearQID').text(YearQID);

    if (iLevel !== "1") {
        $("#SelectSeason").removeAttr("disabled");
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
        AlertDissmissalText(msg, cls, "#divSeasons", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var SeasonQID = row["SeasonQID"];
    var SeasonQID_Name = row["SeasonQID_Name"];
    var YearQID = row["YearQID"];
    var YearQID_Name = row["YearQID_Name"];

    let seasonoption = '<optgroup id="optgroupSelectedseasonoptions" label="Selected Season">\n';
    seasonoption += '<option value="' + SeasonQID + '">' + SeasonQID_Name + '</option>\n';
    seasonoption += '</optgroup>';
    jQuery('#SelectSeason').prepend(seasonoption);
    jQuery('#SelectSeason').val(SeasonQID);
    $("#SelectSeason").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    let yearoption = '<optgroup id="optgroupSelectedyearoptions" label="Selected Year">\n';
    yearoption += '<option value="' + YearQID + '">' + YearQID_Name + '</option>\n';
    yearoption += '</optgroup>';
    jQuery('#SelectYear').prepend(yearoption);
    jQuery('#SelectYear').val(YearQID);
    $("#SelectYear").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSeasons", "before");
        return;
    }

    let iQID = $('#inputhiddenSeasons').val();
    let ObjectName = '[iWrm].[Seasons]';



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

        if (ColumnName === 'Description')
            langDiv.find('#textareaDescription').val(DataText);
               
    }


}

//Clear
function clearForm() {
    jQuery('#inputiUID').val("");  
    jQuery('#inputFromDate').val('');
    jQuery('#inputToDate').val('');
    
    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");
    standardDiv.find('#textareaDescription').val("");

    jQuery('#SelectSeason').val('');
    $("#SelectSeason").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedseasonoptions").remove();

    jQuery('#SelectYear').val('');
    $("#SelectYear").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedyearoptions").remove();


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputName').val('');
        langDiv.find('#textareaDescription').val('');
    }
       
    $('#inputhiddenSeasons').val('');
}

//init
function InitSeasons() {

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
                Seasons_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

