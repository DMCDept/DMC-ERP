jQuery(window).ready(
    function () {
        InitWarehouse_Year_Periods();
    }
);

//Save
function Warehouse_Year_Periods_Save() {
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

    let YearQID = jQuery('#SelectYear').val();
    let iQID = $('#inputhiddenWarehouse_Year_Periods').val();
    let event = '';

    if (iQID === '') {
        argument.push(YearQID);//YearQID   0
        argument.push('');//iQID   1
        event = 'Insert';
    }
    else {
        argument.push(YearQID);//YearQID  0
        argument.push(YearQID);//YearQIDOld 1
        argument.push(iQID);//iQID  2
        argument.push(iQID);//iQIDOld 3
        event = 'Update';
    }
    getYearName(YearQID);

    var standardDiv = jQuery('#DataTabStandard');
    
    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    4

    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name     5

    let FromDate = jQuery('#inputFromDate').val();
    argument.push(FromDate);//FromDate     6

    let ToDate = jQuery('#inputToDate').val();
    argument.push(ToDate);//ToDate     7

    let IsClosed = '';
    if ($("#checkboxIsClosed").is(':checked'))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed);//IsClosed   8

    let IsActivated = '';
    if ($("#checkboxIsActivated").is(':checked'))
        IsActivated = true;
    else
        IsActivated = false;
    argument.push(IsActivated);//IsActivated    9

    argument.push('');//iModify     10

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Warehouse_Year_Periods.asmx/iWrm_Warehouse_Year_Periods_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Warehouse_Year_Periods.asmx/iWrm_Warehouse_Year_Periods_Sp_Upd";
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
                if (iQID === '') ShowNewWarehouse_Year_Periods(response.d);
                else UpdateWarehouse_Year_PeriodsRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Warehouse Year Period Saved Successfully!', "Success", "#divWarehouse_Year_Periods", "before");
                else AlertDissmissalText('Warehouse Year Period Updated Successfully!', "Success", "#divWarehouse_Year_Periods", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Year_Periods", "before");
            }
        });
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
                AlertDissmissalText(err, "Danger", "#divWarehouse_Year_Periods", "before");
            }
        });


}

function initYearName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Year_Periods", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var YearQID = row["iQID"];
    var YearQID_Name = row["YearQID_Name"];

    $('#inputhiddenYearName').val(YearQID_Name);
}

function ShowNewWarehouse_Year_Periods(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Year_Periods", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var YearQID = row["YearQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var YearQID_Name = row["YearQID_Name"];
        
        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + YearQID + '-' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + YearQID + '-' + iQID +  '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + YearQID + '-' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + YearQID + '-' + iQID + '-YearQID_NameField">' + YearQID_Name + '</td>';

        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + YearQID + ',' + iQID +  '" onclick="Warehouse_Year_Periods_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + YearQID + ',' + iQID +  '" onclick="Warehouse_Year_Periods_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyWarehouse_Year_Periods').prepend(newrowdetails);

}

function UpdateWarehouse_Year_PeriodsRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    let YearQID = row[0];
    var iQID = row[2];

    $('#inputhiddenYear').val(YearQID);
    $('#inputhiddenWarehouse_Year_Periods').val(iQID);
    var UpdRow = jQuery('#' + YearQID + '-' + iQID + '-tr');

    var iUID = row[4];
    let Name = row[5];
    let YearQID_Name = $('#inputhiddenYearName').val();

    UpdRow.find('#' + YearQID + '-' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + YearQID + '-' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + YearQID + '-' + iQID + '-YearQID_NameField').text(YearQID_Name);
    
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


    var YearQID = $('#inputhiddenYear').val();
    var iQID = $('#inputhiddenWarehouse_Year_Periods').val();

    var keysArgu = [YearQID, iQID];

    let Key1St = keysArgu[0];
    let Key2Nd = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iWrm].[Warehouse_Year_Periods]';
    langArgu.push(ObjectName);//ObjectName
      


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
                if (SaveResponse.includes('0')) AlertDissmissalText('Warehouse Year Period Localizations Was Not Saved!', "Danger", "#divWarehouse_Year_Periods", "before");
                else AlertDissmissalText('Warehouse Year Period Localizations Saved Successfully!', "Success", "#divWarehouse_Year_Periods", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Year_Periods", "before");
            }
        });
}

//Delete
function Warehouse_Year_Periods_Delete() {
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

    let YearQID = $('#inputhiddenYear').val();
    let iQID = $('#inputhiddenWarehouse_Year_Periods').val();


    argument.push(YearQID);//YearQID     
    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Warehouse_Year_Periods.asmx/iWrm_Warehouse_Year_Periods_Sp_Del";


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
                $('#inputhiddenYear').val('');
                $('#inputhiddenWarehouse_Year_Periods').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Warehouse Year Period , it is Already Used!', "Danger", "#divWarehouse_Year_Periods", "before");
                else {
                    Warehouse_Year_Periods_Qry('Search');
                    AlertDissmissalText('Warehouse Year Period Deleted Successfully!', "Warning", "#divWarehouse_Year_Periods", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Year_Periods", "before");
            }
        });

}

function DeleteWarehouse_Year_Periods(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Year_Periods", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var YearQID = row["YearQID"];
    var iQID = row["iQID"];
    $('#inputhiddenYear').val(YearQID);
    $('#inputhiddenWarehouse_Year_Periods').val(iQID);

}

//Qry
function Warehouse_Year_Periods_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Warehouse_Year_PeriodsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//YearQID
    argument.push('');//iQID   
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Year_Periods.asmx/iWrm_Warehouse_Year_Periods_Sp_Qry";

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
                ShowWarehouse_Year_PeriodsResults(response.d);
                ShowWarehouse_Year_Periods(response.d);
                $("#Warehouse_Year_PeriodsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Year_Periods", "before");
            }
        });


}

function ShowWarehouse_Year_PeriodsResults(result) {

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
        AlertDissmissalText(msg, cls, "#divWarehouse_Year_Periods", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

} 

function ShowWarehouse_Year_Periods(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyWarehouse_Year_Periods').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Year_Periods", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";
       
    var rownumber = 1;


    var rowdetails = '';  
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];

        var YearQID = row["YearQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var YearQID_Name = row["YearQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + YearQID + '-' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + YearQID + '-' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + '-' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + YearQID + '-' + iQID + '-YearQID_NameField">' + YearQID_Name + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + YearQID + ',' + iQID + '" onclick="Warehouse_Year_Periods_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + YearQID + ',' + iQID +  '" onclick="Warehouse_Year_Periods_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyWarehouse_Year_Periods').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "after");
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
function Warehouse_Year_Periods_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let YearQID = Argus[0];
    let iQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(YearQID);//YearQID
    argument.push(iQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Year_Periods.asmx/iWrm_Warehouse_Year_Periods_Sp_Qry";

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
                    ViewWarehouse_Year_Periods(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteWarehouse_Year_Periods(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Year_Periods", "before");
            }
        });


}

function ViewWarehouse_Year_Periods(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Year_Periods", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var YearQID = row["YearQID"];
    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var Name = row["Name"];
    var FromDate = row["FromDate"];
    var ToDate = row["ToDate"];
    var IsClosed = row["IsClosed"];
    var IsActivated = row["IsActivated"];
    var iAccountQID = row["iAccountQID"];
    var YearQID_Name = row["YearQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenWarehouse_Year_Periods').val(iQID);
    $('#inputhiddenYearName').val(YearQID_Name);

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');

    //basictab    
    basicDiv.find('#inputiUID').val(iUID);
    standardDiv.find('#inputName').val(Name);

    $("#inputFromDate").val(FromDate);
    $("#inputFromDate").on('dp.change', function (e) {
        $(this).val(FromDate);
    });

    $("#inputToDate").val(ToDate);
    $("#inputToDate").on('dp.change', function (e) {
        $(this).val(ToDate);
    });

    if (IsClosed === true || IsClosed === 'True')
        $("#checkboxIsClosed").prop("checked", true);
    else
        $("#checkboxIsClosed").prop("checked", false);


    if (IsActivated === true || IsActivated === 'True')
        $("#checkboxIsActivated").prop("checked", true);
    else
        $("#checkboxIsActivated").prop("checked", false);

   
    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelYearQID').text(YearQID);
        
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
        AlertDissmissalText(msg, cls, "#divWarehouse_Year_Periods", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var YearQID = row["YearQID"];
    var YearQID_Name = row["YearQID_Name"];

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
        AlertDissmissalText(msg, cls, "#divWarehouse_Year_Periods", "before");
        return;
    }

    let YearQID = $('#inputhiddenYear').val();
    let iQID = $('#inputhiddenWarehouse_Year_Periods').val();
    let ObjectName = '[iWrm].[Warehouse_Year_Periods]';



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
    jQuery('#inputiUID').val("");
    jQuery('#inputFromDate').val('');
    jQuery('#inputToDate').val('');
    $("#checkboxIsClosed").prop("checked", false);
    $("#checkboxIsActivated").prop("checked", false);

    jQuery('#SelectYear').val('');
    $("#SelectYear").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedyearoptions").remove();

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputName').val('');
    }
       
    $('#inputhiddenYear').val('');
    $('#inputhiddenWarehouse_Year_Periods').val('');
}

//init
function InitWarehouse_Year_Periods() {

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
                Warehouse_Year_Periods_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

