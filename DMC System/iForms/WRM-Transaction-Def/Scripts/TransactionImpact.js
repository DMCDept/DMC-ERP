jQuery(window).ready(
    function () {
        InitImpacts();
    }
);

//Save
function Impact_Save() {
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

    let iQID = $('#inputhiddenImpact').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID   0
        event = 'Insert';
    }
    else {
        argument.push(iQID);//iQID   0
        argument.push(iQID);//iQIDOld 1
        event = 'Update';
    }

    var standardDiv = jQuery('#DataTabStandard');

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    2
    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name    3  

    let RepQID = jQuery('#SelectReps').val();
    if (RepQID === "Load")
        RepQID = '';
    argument.push(RepQID);//RepQID    4

    let TypeQID = jQuery('#SelectType').val();
    if (TypeQID === "Load")
        TypeQID = '';
    argument.push(TypeQID);//TypeQID    5

    let Impact = jQuery('#SelectImpact').val();
    argument.push(Impact);//Impact    6

    let ExtraCost = '';
    if ($("#checkboxExtraCost").is(':checked'))
        ExtraCost = true;
    else
        ExtraCost = false;
    argument.push(ExtraCost);//ExtraCost    7

    let UnitCost = '';
    if ($("#checkboxUnitCost").is(':checked'))
        UnitCost = true;
    else
        UnitCost = false;
    argument.push(UnitCost);//UnitCost    8

    let ChangeDateTime = '';
    if ($("#checkboxChangeDateTime").is(':checked'))
        ChangeDateTime = true;
    else
        ChangeDateTime = false;
    argument.push(ChangeDateTime);//ChangeDateTime    9

    var Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     10


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Transaction_Impact.asmx/iWrm_Transaction_Impact_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Transaction_Impact.asmx/iWrm_Transaction_Impact_Sp_Upd";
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
                    if (iQID === '') ShowNewImpacts(response.d);
                    else  UpdateImpactRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Transaction Impact Saved Successfully!', "Success", "#divTransactionImpacts", "before");
                else AlertDissmissalText('Transaction Impact Updated Successfully!', "Success", "#divTransactionImpacts", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactionImpacts", "before");
            }
        });
}

function ShowNewImpacts(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionImpacts", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    let formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var Description = row["Description"];
        var Name = row["Name"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Impact_View(' + "'ViewCick'" + ',this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Impact_View(' + "'DeleteCick'" + ',this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyImpacts').prepend(newrowdetails);

}

function UpdateImpactRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenImpact').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var Name = row[3];
    var Description = row[10];

    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-DescriptionField').text(Description);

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


    var iQID = $('#inputhiddenImpact').val();

    var langArgu = [];

    let ObjectName = '[iWrm].[Transaction_Impact]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangDescription = langDiv.find('#textareaDescription').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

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
                if (SaveResponse.includes('0')) AlertDissmissalText('Transaction Impact Localizations Was Not Saved!', "Danger", "#divTransactionImpacts", "before");
                else AlertDissmissalText('Transaction Impact Localizations Saved Successfully!', "Success", "#divTransactionImpacts", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactionImpacts", "before");
            }
        });
}

//Delete
function Impact_Delete() {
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

    iQID = $('#inputhiddenImpact').val();

    argument.push(iQID);//iQID  
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transaction_Impact.asmx/iWrm_Transaction_Impact_Sp_Del";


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
                if (SaveResponse.includes('The DELETE statement conflicted'))
                {
                    AlertDissmissalText('Sorry You Cant Delete This Transaction Impact, it is Already Used!', "Danger", "#divTransactionImpacts", "before");
                }
                else {
                    Impacts_Qry('Search');
                    $('#inputhiddenImpact').val('');   
                    AlertDissmissalText('Transaction Impact Deleted Successfully!', "Warning", "#divTransactionImpacts", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactionImpacts", "before");
            }
        });

}

function DeleteImpactRow(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionImpacts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    $('#inputhiddenImpact').val(iQID);

}

//Qry
function Impacts_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#ImpactsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID
    argument.push('');//RepQID
    argument.push('');//TypeQID

    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    //argument.push('');//Top

    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword + '%');//Keyword
    argument.push('ORDER BY [Name] ASC');//Order
    argument.push('');//

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Impact.asmx/iWrm_Transaction_Impact_Sp_Qry";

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
                ShowImpactResults(response.d);
                ShowImpacts(response.d);
                $("#ImpactsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactionImpacts", "before");
            }
        });


}

function ShowImpactResults(result) {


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
        AlertDissmissalText(msg, cls, "#divTransactionImpacts", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowImpacts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyImpacts').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionImpacts", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var Name = row["Name"];
        var Description = row["Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td>';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Impact_View(' + "'ViewCick'" + ',this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Impact_View(' + "'DeleteCick'" + ',this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';

    }
    $('#tbodyImpacts').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divTransactionImpacts", "before");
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
function Impact_View(event, iQID) {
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
    argument.push('');//RepQID
    argument.push('');//TypeQID

    let Top = 'Top 1';
    argument.push(Top);//Top

    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Impact.asmx/iWrm_Transaction_Impact_Sp_Qry";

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
                    ViewImpactCommands(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteImpactRow(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactionImpacts", "before");
            }
        });


}

function ViewImpactCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionImpacts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let TypeQID = row["TypeQID"];
    let RepQID = row["RepQID"];
    let ExtraCost = row["ExtraCost"];
    let UnitCost = row["UnitCost"];
    let ChangeDateTime = row["ChangeDateTime"];
    let Impact = row["Impact"];
    let Description = row["Description"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    $('#inputhiddenImpact').val(iQID);  

    let EmptyLbl = 'This Field Is Empty';


    jQuery('#inputiUID').val(iUID);
    jQuery('#SelectImpact').val(Impact);
    $("#SelectImpact").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    if (ExtraCost === true || ExtraCost === 'True')
        $("#checkboxExtraCost").prop("checked", true);
    else
        $("#checkboxExtraCost").prop("checked", false);
    if (UnitCost === true || UnitCost === 'True')
        $("#checkboxUnitCost").prop("checked", true);
    else
        $("#checkboxUnitCost").prop("checked", false);
    if (ChangeDateTime === true || ChangeDateTime === 'True')
        $("#checkboxChangeDateTime").prop("checked", true);
    else
        $("#checkboxChangeDateTime").prop("checked", false);

    let standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#textareaDescription').val(Description);
    standardDiv.find('#inputName').val(Name);

    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelRepQID').text(RepQID);
    jQuery('#labelTypeQID').text(TypeQID);
    if (TypeQID === '')
        jQuery('#labelTypeQID').text(EmptyLbl);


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
        AlertDissmissalText(msg, cls, "#divTransactionImpacts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var TypeQID = row["TypeQID"];
    var RepQID = row["RepQID"];
    var TypeQID_Description = row["TypeQID_Description"];
    var RepQID_Name = row["RepQID_Name"];

    // Classification Tab select Commands
    //------------------------Employee 

    if (TypeQID !== '') {
        let typeoption = '<optgroup id="optgroupTypeOptions" label="Selected Type">\n';
        typeoption += '<option value="' + TypeQID + '">' + TypeQID_Description + '</option>\n';
        typeoption += '</optgroup>';
        jQuery('#SelectType').append(typeoption);
        jQuery('#SelectType').val(TypeQID);
        $("#SelectType").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }

    if (RepQID !== '') {
        let repoption = '<optgroup id="optgroupRepOptions" label="Reps List">\n';
        repoption += '<option value="' + RepQID + '">' + RepQID_Name + '</option>\n';
        repoption += '</optgroup>';
        jQuery('#SelectReps').append(repoption);
        jQuery('#SelectReps').val(RepQID);
        $("#SelectReps").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
    

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionImpacts", "before");
        return;
    }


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
    //var basicDataDiv = jQuery('#basictab');
    jQuery('#inputiUID').val("");

    jQuery('#SelectImpact').val('');
    $("#SelectImpact").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    $("#checkboxExtraCost").prop("checked", false);
    $("#checkboxUnitCost").prop("checked", false);
    $("#checkboxChangeDateTime").prop("checked", false);


    var standardDiv = jQuery('#DataTabStandard');

    standardDiv.find('#inputName').val("");
    standardDiv.find('#textareaDescription').val("");


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        langDiv.find('#inputName').val('');
        langDiv.find('#textareaDescription').val('');
    }

    jQuery('#SelectType').val('');
    $("#SelectType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectReps').val('');
    $("#SelectReps").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    $('#inputhiddenImpact').val('');

}

//init
function InitImpacts() {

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
                Impacts_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}