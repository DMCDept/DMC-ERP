jQuery(window).ready( 
    function () {
        InitPackages(); 
    }
);

//Qry
function Packages_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#PackageLoad").removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
   
    argument.push('');//iQID
    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword + '%');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order
    argument.push('');//iAccount
    
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Packages.asmx/iHrS_Packages_Sp_Qry";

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
                ShowPackagesResults(response.d);
                ShowPackages(response.d);
                ShowLanguage(response.d);
                ShowLanguageDetail(response.d);               
                $("#PackageLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPackages", "before");
            }
        });


}  

function ShowPackagesResults(result) {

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
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

} 

function ShowPackages(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyPackages').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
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
       

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Packages_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Packages_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
       //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyPackages').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divPackages", "before");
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


//Save
function Packages_Save() {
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

    let iQID = $('#inputhiddenPackage').val();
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

    let iUID = '';
    if ($('#inputhiddenPackageiUID').val() !== '')
        iUID = $('#inputhiddenPackageiUID').val();
    else iUID = '';
    argument.push(iUID);//iUID    2
        
    let Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name     3

    let Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     4
    
      

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/HR-Sal/Packages.asmx/iHrS_Packages_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/HR-Sal/Packages.asmx/iHrS_Packages_Sp_Upd";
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
                if (iQID === '') ShowNewPackages(response.d);
                else { UpdatePackageRow(argument);}
                clearForm();
                $('.bs-addDef-modal-lg').modal('hide');
                if (event === 'Insert') AlertDissmissalText('Package Saved Successfully!', "Success", "#divPackages", "before");
                else AlertDissmissalText('Package Updated Successfully!', "Success", "#divPackages", "before");
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPackages", "before");
            }
        });
}

function Packages_Save_Continue() {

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

    let iQID = $('#inputhiddenPackage').val();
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

    let iUID = '';
    if ($('#inputhiddenPackageiUID').val() !== '')
        iUID = $('#inputhiddenPackageiUID').val();
    else iUID = '';
    argument.push(iUID);//iUID    2

    let Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name     3

    let Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     4
      
    
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/HR-Sal/Packages.asmx/iHrS_Packages_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/HR-Sal/Packages.asmx/iHrS_Packages_Sp_Upd";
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
                ViewPackages(response.d);
                Package_Elements_Qry(); 
                //viewTableLocalizations(response.d);
                if (iQID === '') ShowNewPackages(response.d);
                else { UpdatePackageRow(argument); }
                if (event === 'Insert')
                    AlertDissmissalText('Package Saved Successfully!', "Success", "#addDefModal-tabs", "after");
                else
                    AlertDissmissalText('Package Updated Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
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

    var iQID = $('#inputhiddenPackage').val();
  
    var langArgu = [];

    let ObjectName = '[iHrS].[Packages]';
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
                if (SaveResponse.includes('0')) AlertDissmissalText("Package Localizations Was Not Saved!", "Danger", "#divPackages", "before");
                else AlertDissmissalText("Package Localizations Saved Successfully!", "Success", "#divPackages", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPackages", "before");
            }
        });
}

function ShowNewPackages(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage; 
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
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


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Packages_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Packages_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';

        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyPackages').prepend(newrowdetails);

}

function UpdatePackageRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenPackage').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let Name = row[3];

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);

} 

//Delete
function Packages_Delete() {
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

    let iQID = $('#inputhiddenPackage').val();

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HR-Sal/Packages.asmx/iHrS_Packages_Sp_Del";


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
                $('#inputhiddenPackage').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText("Sorry You Cant Delete This Package, it is Already Used!!", "Danger", "#divPackages", "before");
                else {
                    Packages_Qry('Search');                    
                    AlertDissmissalText("Package Deleted Successfully!", "Warning", "#divPackages", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPackages", "before");
            }
        });

}

function DeletePackage(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenPackage').val(iQID);

} 

//View
function Packages_View(event, iQID) {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
   

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Packages.asmx/iHrS_Packages_Sp_Qry";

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
                    ViewPackages(response.d);
                    Package_Elements_Qry();
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeletePackage(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPackages", "before");
            }
        });


}

function ViewPackages(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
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


    var standardDiv = jQuery('#DataTabStandard');

    let EmptyLbl = 'This Field Is Empty';
        
    $('#inputhiddenPackage').val(iQID);  
    $('#inputhiddenPackageiUID').val(iUID);

    $("#detailTab").removeClass(["disabled"]);

    //basictab
    standardDiv.find('#inputName').val(Name);
    standardDiv.find('#textareaDescription').val(Description);
    jQuery('#labeliUID').text(iUID);

    //systemtab
    
    jQuery('#labeliQID').text(iQID);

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

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }


    let PackageiQID = $('#inputhiddenPackage').val();
    let ObjectName = '[iHrS].[Packages]';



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
    var standardDiv = jQuery('#DataTabStandard');
    $("#detailTab").addClass(["disabled"]);            
    $('#labeliUID').text('iUID'); 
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

   
    $('#inputhiddenPackage').val('');
}

/*---------------------------------------------------------------------------*/
//Detail part


//Save Detail
function Package_Elements_Save() {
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

    let PackageQID = $('#inputhiddenPackage').val();
    let ElementQID = '';
    let event = '';

    if ($('#inputhiddenPackage_Element').val() === '') {
        argument.push(PackageQID);//PackageQID   0
        ElementQID = jQuery('#SelectElement').val();
        argument.push(ElementQID);//ElementQID   1
        event = 'Insert';
    }
    else {
        argument.push(PackageQID);//PackageQID  0
        argument.push(PackageQID);//PackageQIDOld 1
        ElementQID = $('#inputhiddenPackage_Element').val();
        argument.push(ElementQID);//ElementQID  2
        argument.push(ElementQID);//ElementQIDOld 3
        event = 'Update';
    }
    getElementName(ElementQID);

    var standardDetailDiv = jQuery('#DataTabStandarddetail');
    let Notes = standardDetailDiv.find('#textareaNotes').val();
    argument.push(Notes);    //Notes 4 

    var Order = jQuery('#inputOrder').val();
    argument.push(Order);//Order     5

    let Active = '';
    if ($("#checkboxActive").is(':checked'))
        Active = true;
    else
        Active = false;
    argument.push(Active);//Active    6      

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";
     
    if ($('#inputhiddenPackage_Element').val() === '') {
        srv = "/iServices/Core/HR-Sal/Package_Elements.asmx/iHrS_Package_Elements_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/HR-Sal/Package_Elements.asmx/iHrS_Package_Elements_Sp_Upd";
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
                //saveDetailTableLocalizations(response.d);
                if ($('#inputhiddenPackage_Element').val() === '') ShowNewPackage_Element(response.d);
                else { UpdatePackage_ElementRow(argument); }
                $('.bs-addDetail-modal-lg').modal('hide');
                clearDetailForm();
                if (event === 'Insert') AlertDissmissalText('Package Element Saved Successfully!', "Success", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Package Element Updated Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

function Package_Elements_Save_Continue() {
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

    let PackageQID = $('#inputhiddenPackage').val();
    let ElementQID = '';
    let event = '';

    if ($('#inputhiddenPackage_Element').val() === '') {
        argument.push(PackageQID);//PackageQID   0
        ElementQID = jQuery('#SelectElement').val();
        argument.push(ElementQID);//ElementQID   1
        event = 'Insert';
    }
    else {
        argument.push(PackageQID);//PackageQID  0
        argument.push(PackageQID);//PackageQIDOld 1
        ElementQID = $('#inputhiddenPackage_Element').val();
        argument.push(ElementQID);//ElementQID  2
        argument.push(ElementQID);//ElementQIDOld 3
        event = 'Update';
    }
    getElementName(ElementQID);

    var standardDetailDiv = jQuery('#DataTabStandarddetail');
    let Notes = standardDetailDiv.find('#textareaNotes').val();
    argument.push(Notes);    //Notes 4 

    var Order = jQuery('#inputOrder').val();
    argument.push(Order);//Order     5

    let Active = '';
    if ($("#checkboxActive").is(':checked'))
        Active = true;
    else
        Active = false;
    argument.push(Active);//Active    6      

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if ($('#inputhiddenPackage_Element').val() === '') {
        srv = "/iServices/Core/HR-Sal/Package_Elements.asmx/iHrS_Package_Elements_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/HR-Sal/Package_Elements.asmx/iHrS_Package_Elements_Sp_Upd";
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
                //saveDetailTableLocalizations(response.d);
                if ($('#inputhiddenPackage_Element').val() === '') ShowNewPackage_Element(response.d);
                else { UpdatePackage_ElementRow(argument); }
                ViewPackage_Element(response.d);
                ViewDetailSelectCommands(response.d);                
                if (event === 'Insert') AlertDissmissalText('Package Element Saved Successfully!', "Success", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Package Element Updated Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

function getElementName(iQID) {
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
    argument.push(iQID);//iQID 
    argument.push('');//TypeQID
    argument.push('');//CurrencyQID
    argument.push('');//ElementQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Qry";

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
                initElementName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "before");
            }
        });


}

function initElementName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#addDefModal-tabs", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ElementQID = row["iQID"];
    var ElementQID_Name = row["Name"];

    $('#inputhiddenElementName').val(ElementQID_Name);
}

function ShowNewPackage_Element(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetailDetails = '';

    formLbl = "$('#detailFormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var PackageQID = row["PackageQID"];
        var ElementQID = row["ElementQID"];
        var PackageQID_Name = row["PackageQID_Name"];
        var ElementQID_Name = row["ElementQID_Name"];
        var Notes = row["Notes"];

        newrowdetailDetails += '<tr class="align-content-center bg-info text-white"  id="' + PackageQID + '-' + ElementQID + '-tr">';
        newrowdetailDetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';


        newrowdetailDetails += '<td class="align-middle" id ="' + PackageQID + '-' + ElementQID + '-PackageQID_NameField">' + PackageQID_Name + '</td>';
        newrowdetailDetails += '<td class="align-middle text-center" id ="' + PackageQID + '-' + ElementQID + '-ElementQID_NameField">' + ElementQID_Name + '</td>';
        newrowdetailDetails += '<td class="align-middle text-center" id ="' + PackageQID + '-' + ElementQID + '-NotesField">' + Notes + '</td>';

        newrowdetailDetails += '<td class="text-center">';
        //table row Controls
        newrowdetailDetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + PackageQID + ',' + ElementQID + '" onclick="Package_Elements_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDetail-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetailDetails += '<button id ="' + PackageQID + '-' + ElementQID + '-delbtnDetail" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + PackageQID + ',' + ElementQID + '" onclick="Package_Elements_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetailDetails += '</td>';
        newrowdetailDetails += '</tr>';

    }

    $('#tbodyPackageDetails').prepend(newrowdetailDetails);

}

function UpdatePackage_ElementRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var PackageQID = row[0];
    var ElementQID = row[2];

    $('#inputhiddenPackage').val(PackageQID);
    $('#inputhiddenPackage_Element').val(ElementQID);
    var UpdRow = jQuery('#' + PackageQID + '-' + ElementQID + '-tr');

    var PackageQID_Name = $('#inputhiddenPackageName').val();
    var ElementQID_Name = $('#inputhiddenElementName').val();
    var Notes = row[4];


    UpdRow.find('#' + PackageQID + '-' + ElementQID + '-PackageQID_NameField').text(PackageQID_Name);
    UpdRow.find('#' + PackageQID + '-' + ElementQID + '-ElementQID_NameField').text(ElementQID_Name);
    UpdRow.find('#' + PackageQID + '-' + ElementQID + '-NotesField').text(Notes);
}

function saveDetailTableLocalizations(result) {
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

    var PackageQID = $('#inputhiddenPackage').val();
    var ElementQID = $('#inputhiddenPackage_Element').val();

    var keysArgu = [PackageQID, ElementQID];

    let Key1St = keysArgu[0];
    let Key2Nd = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iHrS].[Package_Elements]';
    langArgu.push(ObjectName);//ObjectName

    let Keys = 'Key1St=' + Key1St + '|' + Key2Nd;
    langArgu.push(Keys);//iQID

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DetailDataTab');

        var LangNotes = langDiv.find('#textareaNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangNotes !== '') {
            Field = 'Notes|' + LangNotes;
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Package Element Localizations Was Not Saved!', "Danger", "#addDefModal-tabs", "after");
                else AlertDissmissalText('Package Element Localizations Saved Successfully!', "Success", "#addDefModal-tabs", "after");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}

//Delete Detail
function Package_Elements_Delete() {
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


    let PackageQID = $('#inputhiddenPackage').val();
    let ElementQID = $('#inputhiddenPackage_Element').val();


    argument.push(PackageQID);//PackageQID 
    argument.push(ElementQID);//ElementQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HR-Sal/Package_Elements.asmx/iHrS_Package_Elements_Sp_Del";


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
                jQuery('#' + PackageQID + '-' + ElementQID + '-tr').remove();
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Package Element, it is Already Used!', "Danger", "#divPackage_Element", "before");
                else {
                    Package_Elements_Qry('Search');
                    AlertDissmissalText('Package Element Deleted Successfully!', "Warning", "#addDefModal-tabs", "after");
                }
                $('#inputhiddenPackage_Element').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });

}

function DeletePackage_Element(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let PackageQID = row["PackageQID"];
    let ElementQID = row["ElementQID"];
    $('#inputhiddenPackage').val(PackageQID);
    $('#inputhiddenPackage_Element').val(ElementQID);

}

//Qry Detail
function Package_Elements_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#PackageDetailsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    PackageQID = $('#inputhiddenPackage').val();
    argument.push(PackageQID);//PackageQID 
    argument.push('');//ElementQID 
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchDetail').val();
    if (Keyword === "%%")
        Keyword = '';
    argument.push('%' + Keyword + '%');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Package_Elements.asmx/iHrS_Package_Elements_Sp_Qry";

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
                ShowPackage_ElementResults(response.d);
                ShowPackage_Element(response.d);
                $("#PackageDetailsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPackages", "before");
            }
        });


}

function ShowPackage_ElementResults(result) {

    var rows = JSON.parse(result);

    var detailRecords = jQuery('#btnRecordsNodetail').html();
    jQuery('#btnRecordsNodetail').html('');
    var detailResult = jQuery('#btnResultOfRecordsdetail').html();
    jQuery('#btnResultOfRecordsdetail').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNodetail').append(tRecords);
    $('#btnResultOfRecordsdetail').append(tResult);

}

function ShowPackage_Element(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyPackageDetails').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackage_Element", "before");
        return;
    }
    formLbl = "$('#detailFormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var PackageQID = row["PackageQID"];
        var ElementQID = row["ElementQID"];
        var PackageQID_Name = row["PackageQID_Name"];
        var ElementQID_Name = row["ElementQID_Name"];
        var Notes = row["Notes"];

        rowdetails += '<tr class="align-content-center" id="' + PackageQID + '-' + ElementQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + PackageQID + '-' + ElementQID + '-PackageQID_NameField">' + PackageQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + PackageQID + '-' + ElementQID + '-ElementQID_NameField">' + ElementQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + PackageQID + '-' + ElementQID + '-NotesField">' + Notes + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + PackageQID + ',' + ElementQID + '" onclick="Package_Elements_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDetail-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button id ="' + PackageQID + '-' + ElementQID + '-delbtnDetail" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + PackageQID + ',' + ElementQID + '" onclick="Package_Elements_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDetailModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyPackageDetails').append(rowdetails);

}

function ShowLanguageDetail(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageListdetail = jQuery('#ulLanguagesdetail').html();
    var LanguageContentdetail = jQuery('#langtabContentdetail').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divPackages", "before");
        return;
    }

    for (il = 0; il < rows.iDataLang.length; ++il) {
        let langDetail = '';
        let langContentDetail = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        var langlinkdetail = '';
        langlinkdetail = LanguageListdetail.replace('>Standard<!----><', '>' + NativeName + '<');
        langlinkdetail = langlinkdetail.replace('"languageClassdetail"', '"' + Class + '"');
        langlinkdetail = langlinkdetail.replace('#DataTabStandarddetail', "#" + NodeName.toLowerCase() + 'DetailDataTab');

        var langtabdetail = '';
        langtabdetail = LanguageContentdetail.replace('id="DataTabStandarddetail"', 'id="' + NodeName.toLowerCase() + 'DetailDataTab"');

        langDetail = langDetail + langlinkdetail;
        jQuery('#ulLanguagesdetail').append(langDetail);

        langContentDetail = langContentDetail + langtabdetail;
        jQuery('#langtabContentdetail').append(langContentDetail);
    }

    $("#langdefLbldetail").eq(0).addClass(["active"]);
    $("#DataTabStandarddetail").addClass(["active"]);

}

//View Detail
function Package_Elements_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let PackageQID = Argus[0];
    let ElementQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(PackageQID);//PackageQID
    argument.push(ElementQID);//ElementQID  
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Package_Elements.asmx/iHrS_Package_Elements_Sp_Qry";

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
                    ViewPackage_Element(response.d);
                    ViewDetailSelectCommands(response.d);
                    //viewDetailTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeletePackage_Element(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
} 

function ViewPackage_Element(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let PackageQID = row["PackageQID"];
    let ElementQID = row["ElementQID"];
    let Notes = row["Notes"];
    let Order = row["Order"];
    let Active = row["Active"];
    let iAccountQID = row["iAccountQID"];
    let PackageQID_Name = row["PackageQID_Name"];
    let ElementQID_Name = row["ElementQID_Name"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenPackage_Element').val(ElementQID);
    $('#inputhiddenPackage').val(PackageQID);
    $('#inputhiddenPackageName').val(PackageQID_Name);
    $('#inputhiddenElementName').val(ElementQID_Name);

    //basictab 
    var standardDetailDiv = jQuery('#DataTabStandarddetail');

    jQuery('#inputOrder').val(Order);
    standardDetailDiv.find('#textareaNotes').val(Notes);

    if (Active === true || Active === 'True')
        $("#checkboxActive").prop("checked", true);
    else
        $("#checkboxActive").prop("checked", false);


    //systemtab
    jQuery('#labelElementQID').text(ElementQID);
    jQuery('#labelPackageQID').text(PackageQID);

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

function ViewDetailSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var ElementQID = row["ElementQID"];
    var ElementQID_Name = row["ElementQID_Name"];

    let elementoption = '<option id="selectedelementoption" value="' + ElementQID + '"  disapled>' + ElementQID_Name + '</option>\n';
    jQuery('#SelectElement').append(elementoption);
    jQuery('#SelectElement').val(ElementQID);
    $("#SelectElement").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

   
}

function viewDetailTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPackages", "before");
        return;
    }

    let PackageQID = $('#inputhiddenPackage').val();
    let ElementQID = $('#inputhiddenPackage_Element').val();
    let ObjectName = '[iHrS].[Package_Elements]';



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

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DetailDataTab');

        if (ColumnName === 'Notes')
            langDiv.find('#textareaNotes').val(DataText);
    }


}

//Clear Detail
function clearDetailForm() {
    $("#checkboxActive").prop("checked", false);
    jQuery('#inputOrder').val('');


    $("#SelectElement").val($("#SelectElement option:first").val());
    $("#SelectElement").trigger('change');
    jQuery('#selectedelementoption').remove();


    var standardDetailDiv = jQuery('#DataTabStandarddetail');
    standardDetailDiv.find('#textareaNotes').val('');

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DetailDataTab');
        langDiv.find('#textareaNotes').val('');

    }
    $('#inputhiddenPackage_Element').val('');
}

/*---------------------------------------------------------------------------*/

//init
function InitPackages() {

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
                Packages_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}