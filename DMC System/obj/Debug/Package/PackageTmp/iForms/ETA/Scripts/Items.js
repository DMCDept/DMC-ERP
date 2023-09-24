jQuery(window).ready(
    function () {
        InitItems();        
    }    
);

function initIssuersCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $('#IssuersModal').modal('show');

    var argument = [];
    argument.push(''); //iQID
    argument.push('');//Tops
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/ETA/Issuers.asmx/iEta_Issuers_Sp_Qry";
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
                initIssuers(response.d);
                $("#loadIssuer").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function initIssuers(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }


    let IssuerData = '';

    if (rows.iData.length === 0) {
        IssuerData += '<p> No Data To Provide</p>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CompanyName = row["CompanyName"];
        let CompanyNameAR = row["CompanyNameAR"];
        let issuerLbl = "jQuery('#aIssuersModal').text('" + CompanyName + "');";
        IssuerData += '<div class="col-md-6 p-2">\n';
        IssuerData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="' + issuerLbl + 'SetIssuer(this.name);">' + CompanyName + '</button>\n';
        IssuerData += '</div>\n';

    }
    jQuery('#IssuerOptions').append(IssuerData);

}
function SetIssuer(argu) {
    jQuery('#inputhiddenIssuerQID').val(argu);
    Items_Qry();
}

//Save
function Items_Save() {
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

    let iQID = $('#inputhiddenItems').val();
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

    let ID = jQuery("#inputID").val();
    argument.push(ID);//ID   2
    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    3
    var Name = jQuery('#inputName').val();
    argument.push(Name);//Name    4
    var NameAR = jQuery('#inputNameAR').val();
    argument.push(NameAR);//NameAR   5
    var GPC = jQuery('#inputGPC').val();
    argument.push(GPC);//GPC    8
    var GS1 = jQuery('#inputGS1').val();
    argument.push(GS1);//GS1  11
    let EGS = jQuery('#inputEGS').val();
    argument.push(EGS);//EGS    12   

    var UnitType = jQuery('#SelectUnitType').val();
    argument.push(UnitType);//UnitType   7
    var TaxableTypes = jQuery('#SelectTaxableTypes').val();
    argument.push(TaxableTypes);//TaxableTypes   9 
    var TaxSubtypes = jQuery('#SelectTaxSubtypes').val();
    argument.push(TaxSubtypes);//TaxSubtypes   10

    let IsApproved = '';
    if ($("#checkboxIsApproved").is(':checked'))
        IsApproved = true;
    else
        IsApproved = false;
    argument.push(IsApproved);//IsApproved    46

    let Stoped = '';
    if ($("#checkboxStoped").is(':checked'))
        Stoped = true;
    else
        Stoped = false;
    argument.push(Stoped);//Stoped    46

    let ProductQID = jQuery('#SelectProductQID').val();
    argument.push(ProductQID);//ProductQID     17

    let IssuerQID = jQuery('#inputhiddenIssuerQID').val();
    argument.push(IssuerQID); //IssuerQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/ETA/Items.asmx/iEta_Items_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/ETA/Items.asmx/iEta_Items_Sp_Upd";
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
                if (iQID === '') ShowNewItems(response.d);
                else UpdateItemsRow(response.d);
                //saveTableLocalizations(response.d);
                clearForm();    
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divItems", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItems", "before");
            }
        });
}

function ShowNewItems(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divItems", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        let NameAR = row["NameAR"];
        let ProductQID_Name = row["ProductQID_Name"];

        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ItemNameField">' + Name + '</td>';
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Items_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Items_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        newrowdetails += '</td>';
        newrowdetails += '</tr>';     
    }
    
    $('#tbodyItems').prepend(newrowdetails);

}

function UpdateItemsRow(result) {
    
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divItems", "before");
        return;
    }

    var row = rows.iData[0];
    var iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let NameAR = row["NameAR"];


    var UpdRow = jQuery('#' + iQID + '-tr');

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-ItemNameField').text(Name);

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

    var iQID = $('#inputhiddenItems').val();


    var langArgu = [];

    let ObjectName = '[iCnt].[Contacts]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    let Name = document.querySelectorAll("[id='inputName']");
    let FirstName = document.querySelectorAll("[id='inputRegistrationDate']");
    let SecondName = document.querySelectorAll("[id='inputSecondName']");
    let ThirdName = document.querySelectorAll("[id='inputThirdName']");
    let FourthName = document.querySelectorAll("[id='inputGPC']");
    let FamilyName = document.querySelectorAll("[id='inputFamilyName']");
    let Title = document.querySelectorAll("[id='inputTitle']");
    let Nickname = document.querySelectorAll("[id='inputNickname']");
    let Notes = document.querySelectorAll("[id='textareaNotes']");

    for (il = 0; il < LangRows.length; ++il) {

        let ill = il + 1;

        var NodeName = LangRows[il];

        let LangName = Name[ill].value;
        let LangFirstName = FirstName[ill].value;
        let LangSecondName = SecondName[ill].value;
        let LangThirdName = ThirdName[ill].value;
        let LangFourthName = FourthName[ill].value;
        let LangFamilyName = FamilyName[ill].value;
        let LangTitle = Title[ill].value;
        let LangNickname = Nickname[ill].value;
        let LangNotes = Notes[ill].value;

        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);

        if (LangName !== '') {
            let Field1 = 'Name|' + LangName;
            langArgu.push(Field1);
        }
        else if (LangFirstName !== '') {
            let Field2 = 'FirstName|' + LangFirstName;
            langArgu.push(Field2);
        }
        else if (LangSecondName !== '') {
            let Field3 = 'SecondName|' + LangSecondName;
            langArgu.push(Field3);
        }
        else if (LangThirdName !== '') {
            let Field4 = 'ThirdName|' + LangThirdName;
            langArgu.push(Field4);
        }
        else if (LangFourthName !== '') {
            let Field5 = 'FourthName|' + LangFourthName;
            langArgu.push(Field5);
        }
        else if (LangFamilyName !== '') {
            let Field6 = 'FamilyName|' + LangFamilyName;
            langArgu.push(Field6);
        }
        else if (LangTitle !== '') {
            let Field7 = 'Title|' + LangTitle;
            langArgu.push(Field7);
        }
        else if (LangNickname !== '') {
            let Field8 = 'Nickname|' + LangNickname;
            langArgu.push(Field8);
        }
        else if (LangNotes !== '') {
            let Field9 = 'Notes|' + LangNotes;
            langArgu.push(Field9);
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
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divItems", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItems", "before");
            }
        });
}

//Delete
function Items_Delete() {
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

    let iQID = $('#inputhiddenItems').val();

    argument.push(iQID);//iQID  
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/ETA/Items.asmx/iEta_Items_Sp_Del";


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
                jQuery('#' + iQID + '-tr').remove();    
                $('#inputhiddenItems').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divItems", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItems", "before");
            }
        });
    
}

function DeleteItems(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divItems", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    $('#inputhiddenItems').val(iQID);

}

//Qry
function Items_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
      
    $("#ReceiversLoad").removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);

    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push(''); //iQID
    argument.push(''); //ProductQID
    let IssuerQID = jQuery('#inputhiddenIssuerQID').val();
    argument.push(IssuerQID); //IssuerQID

    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push('');//Where

    let Keyword = jQuery('#inputSearch').val();
    if (Keyword !== '')
        argument.push('%'+ Keyword);//Keyword
    else argument.push('');//Keyword
    argument.push('ORDER BY [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/ETA/Items.asmx/iEta_Items_Sp_Qry";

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
                ShowItemsResults(response.d);
                ShowItems(response.d);
                $("#ReceiversLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItems", "before");
                $("#ReceiversLoad").addClass(["d-none"]);
            }
        });
    
    
}

function ShowItemsResults(result) {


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
        AlertDissmissalText(msg, cls, "#divItems", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    
    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowItems(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyItems').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divItems", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {       

        var row = rows.iData[c];
        var iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        let NameAR = row["NameAR"];
        let ProductQID_Name = row["ProductQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID +'-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ItemNameField">' + Name + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Items_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Items_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        rowdetails += '</td>';
        rownumber++;
        rowdetails += '</tr>';               
                
    }
    $('#tbodyItems').append(rowdetails);     
    
}

//View
function Items_View(event, iQID) {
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
    argument.push(''); //ContactQID
    let IssuerQID = jQuery('#inputhiddenIssuerQID').val();
    argument.push(IssuerQID); //IssuerQID

    let Top = '';
    argument.push(Top);//Top

    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/ETA/Items.asmx/iEta_Items_Sp_Qry";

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
                    ViewItem(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteItems(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItems", "before");
            }
        });


}

function ViewItem(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divItems", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let ID = row["ID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let NameAR = row["NameAR"];
    let GPC = row["GPC"];
    let GS1 = row["GS1"];
    let EGS = row["EGS"];
    let IsApproved = row["IsApproved"];
    let Stoped = row["Stoped"];
    let ProductQID = row["ProductQID"];
    let IssuerQID = row["IssuerQID"];
    let IssuerQID_CompanyName = row["IssuerQID_CompanyName"];
    let iLangIssuerQID_CompanyName = row["iLangIssuerQID_CompanyName"];
    let ProductQID_Name = row["ProductQID_Name"];
    let iLangProductQID_Name = row["iLangProductQID_Name"];


    $('#inputhiddenItems').val(iQID);

    let EmptyLbl = 'This Field Is Empty';


    //basictab
    if (Stoped === true || Stoped === 'True')
        $("#checkboxStoped").prop("checked", true);
    else
        $("#checkboxStoped").prop("checked", false);

    if (IsApproved === true || IsApproved === 'True')
        $("#checkboxIsApproved").prop("checked", true);
    else
        $("#checkboxIsApproved").prop("checked", false);

    jQuery('#inputID').val(ID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputNameAR').val(NameAR);
    jQuery('#inputEGS').val(EGS);
    jQuery('#inputGS1').val(GS1);
    jQuery('#inputGPC').val(GPC);

    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelProductQID').text(ProductQID);
    jQuery('#labelIssuerQID').text(IssuerQID);


    //trackingtab
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];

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
        AlertDissmissalText(msg, cls, "#divItems", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let UnitType = row["UnitType"];
    let TaxableTypes = row["TaxableTypes"];
    let TaxSubtypes = row["TaxSubtypes"];
    let ProductQID = row["ProductQID"];
    let IssuerQID = row["IssuerQID"];
    let IssuerQID_CompanyName = row["IssuerQID_CompanyName"];
    let iLangIssuerQID_CompanyName = row["iLangIssuerQID_CompanyName"];
    let ProductQID_Name = row["ProductQID_Name"];
    let iLangProductQID_Name = row["iLangProductQID_Name"];

    let ProductOption = '<option id="selectedProductOption" value="' + ProductQID + '"  disapled>' + ProductQID_Name + '</option>\n';
    jQuery('#SelectProductQID').append(ProductOption);
    jQuery('#SelectProductQID').val(ProductQID);
    $("#SelectProductQID").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    jQuery('#SelectTaxableTypes').val(TaxableTypes);
    $("#SelectTaxableTypes").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });    

    jQuery('#SelectUnitType').val(UnitType);
    $("#SelectUnitType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    jQuery('#SelectTaxSubtypes').val(TaxSubtypes);
    $("#SelectTaxSubtypes").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divItems", "before");
        return;
    }


    let ContactiQID = $('#inputhiddenItems').val();
    let ObjectName = '[iCnt].[Contacts]';

    let Name = document.querySelectorAll("[id='inputName']");
    let FirstName = document.querySelectorAll("[id='inputRegistrationDate']");
    let SecondName = document.querySelectorAll("[id='inputSecondName']");
    let ThirdName = document.querySelectorAll("[id='inputThirdName']");
    let FourthName = document.querySelectorAll("[id='inputGPC']");
    let FamilyName = document.querySelectorAll("[id='inputFamilyName']");
    let Title = document.querySelectorAll("[id='inputTitle']");
    let Nickname = document.querySelectorAll("[id='inputNickname']");
    let Notes = document.querySelectorAll("[id='textareaNotes']");

    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {
        let ill = ll + 1;
        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        let ColumnName = row["ColumnName"];
        let DataText = row["DataText"];

        if (ColumnName === 'Name')
            Name[ill].value = DataText;
        else if (ColumnName === 'FirstName')
            FirstName[ill].value = DataText;
        else if (ColumnName === 'SecondName')
            SecondName[ill].value = DataText;
        else if (ColumnName === 'ThirdName')
            ThirdName[ill].value = DataText;
        else if (ColumnName === 'FourthName')
            FourthName[ill].value = DataText;
        else if (ColumnName === 'FamilyName')
            FamilyName[ill].value = DataText;
        else if (ColumnName === 'Title')
            Title[ill].value = DataText;
        else if (ColumnName === 'Nickname')
            Nickname[ill].value = DataText;
        else if (ColumnName === 'Notes')
            Notes[ill].value = DataText;

    }


}

//Clear
function clearForm() {
    $("#checkboxStoped").prop("checked", true);
    $("#checkboxIsApproved").prop("checked", true);

    jQuery('#inputID').val("");
    jQuery('#inputiUID').val("");
    jQuery('#inputName').val("");
    jQuery('#inputNameAR').val("");
    jQuery('#inputEGS').val("");
    jQuery('#inputGS1').val("");
    jQuery('#inputGPC').val("");

    jQuery('#SelectProductQID').val($("#SelectProductQID option:first").val());
    $("#SelectProductQID").trigger('change');
    jQuery('#selectedProductOption').remove();

    jQuery('#SelectTaxableTypes').val($("#SelectTaxableTypes option:first").val());
    $("#SelectTaxableTypes").trigger('change');

    jQuery('#SelectUnitType').val($("#SelectUnitType option:first").val());
    $("#SelectUnitType").trigger('change');

    jQuery('#SelectTaxSubtypes').val($("#SelectTaxSubtypes option:first").val());
    $("#SelectTaxSubtypes").trigger('change');

    $('#inputhiddenItems').val('');
}

function initselect() {
    SelectProductCommands();
    SelectUnitTypesCommands();
    SelectTaxableTypesCodesCommands();
    SelectTaxSubtypesCodesCommands();
}

//init
function InitItems() {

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
                initIssuersCommands();
                initselect();             
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });    

}