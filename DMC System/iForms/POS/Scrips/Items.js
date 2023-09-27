jQuery(window).ready(
    function () {
        InitItem();
    }
);

//Qry
function Item_Qry() {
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
    argument.push('');//iQID   
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Items.asmx/POS_Items_Sp_Qry";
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
                ShowItem(response.d);
                ShowItemResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItem", "before");
            }
        });


}
function clear_Qry() {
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
    argument.push('');//iQID      
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Items.asmx/POS_Items_Sp_Qry";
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
                ShowItem(response.d);
                ShowItemResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItem", "before");
            }
        });


}

function ShowItem(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyItems').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var IsStoped = row["IsStoped"];


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsStopedField">' + IsStoped + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Item_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Item_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyItems').append(rowdetails);

}
function ShowItemResults(result) {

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
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

//isert or update 
function saveOrUpdate() {
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        saveItem();
    }
    else {
        Item_update();
    }
}

//view
function Item_View(event, iQID) {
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
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Items.asmx/POS_Items_Sp_Qry";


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
                }
                if (event === 'DeleteCick') {
                    Item_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItem", "before");
            }
        });


}
function ViewItem(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let ID = row["ID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let ImageUrl = row["ImageUrl"];
    let ExtensionQID = row["ExtensionQID"];
    let HasOriginNumber = row["HasOriginNumber"];
    let OriginNumberRegEx = row["OriginNumberRegEx"];
    let HasBatch = row["HasBatch"];
    let TypeQID = row["TypeQID"];
    let CategoryQID = row["CategoryQID"];
    let ClassQID = row["ClassQID"];
    let UomQID = row["UomQID"];
    let PackageQID = row["PackageQID"];
    let Decimal = row["Decimal"];
    let NumberOfValues = row["NumberOfValues"];
    let Value1 = row["Value1"];
    let Value2 = row["Value2"];
    let Value3 = row["Value3"];
    let TaxQID = row["TaxQID"];
    let IsTaxFree = row["IsTaxFree"];
    let MaxQuantity = row["MaxQuantity"];
    let MinQuantity = row["MinQuantity"];
    let GenerateDayCount = row["GenerateDayCount"];
    let IsStoped = row["IsStoped"];
    let GPC = row["GPC"];
    let GS1 = row["GS1"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    if (iQID !== '') {
        jQuery('#optgroupItemQIDoption').html('');
        jQuery('#optgroupItemQIDoption').append('<option value="' + iQID + '">' + Name + '</option>');
        $('#inputhiddeniQID').val(iQID);
    }
    //basictab    
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputUName').val(Name);
    jQuery('#inputDecimal').val(Decimal);
    jQuery('#inputNumberOfValues').val(NumberOfValues);
    jQuery('#inputValue1').val(Value1);
    jQuery('#inputValue2').val(Value2);
    jQuery('#inputValue3').val(Value3);
    jQuery('#inputGenerateDayCount').val(GenerateDayCount);

    if (HasOriginNumber === true || HasOriginNumber === 'True')
        $("#checkboxHasOriginNumber").prop("checked", true);
    else
        $("#checkboxHasOriginNumber").prop("checked", false);

    if (IsStoped === true || IsStoped === 'True')
        $("#checkboxIsStoped").prop("checked", true);
    else
        $("#checkboxIsStoped").prop("checked", false);
   

    //trackingtab
    jQuery('#labeliQID').text(iQID);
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

//insert
function saveItem() {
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


    argument.push(''); //iQID

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID


    let ID = jQuery('#inputID').val();
    argument.push(ID); 

    let Name = jQuery('#inputUName').val();
    argument.push(Name);
    
    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Name

    let ImageUrl = jQuery('#inputImageUrl').val();
    argument.push(ImageUrl);

    let ExtensionQID = jQuery('#selectExtensionQID').val();
    argument.push(ExtensionQID); //Name

    let HasOriginNumber = '';
    if ($("#checkboxHasOriginNumber").is(':checked'))
        HasOriginNumber = true;
    else
        HasOriginNumber = false;
    argument.push(HasOriginNumber);

    let OriginNumberRegEx = jQuery('#inputOriginNumberRegEx').val();
    argument.push(OriginNumberRegEx); //Name 

    let HasBatch = '';
    if ($("#checkboxHasBatch").is(':checked'))
        HasBatch = true;
    else
        HasBatch = false;
    argument.push(HasBatch);


    let TypeQID = jQuery('#selectTypeQID').val();
    argument.push(TypeQID); //Name

    let CategoryQID = jQuery('#selectCategoryQID').val();
    argument.push(CategoryQID); //Name

    let ClassQID = jQuery('#selectClassQID').val();
    argument.push(ClassQID); //Name

    let UomQID = jQuery('#selectUomQID').val();
    argument.push(UomQID); //Name

    let PackageQID = jQuery('#selectPackageQID').val();
    argument.push(PackageQID); //Name

    let Decimal = jQuery('#inputDecimal').val();
    argument.push(Decimal); //Name


    let NumberOfValues = jQuery('#inputNumberOfValues').val();
    argument.push(NumberOfValues); //Name

    let Value1 = jQuery('#inputValue1').val();
    argument.push(Value1); //Name

    let Value2 = jQuery('#inputValue2').val();
    argument.push(Value2); //Name

    let Value3 = jQuery('#inputValue3').val();
    argument.push(Value3); //Name

    let TaxQID = jQuery('#selectTaxQID').val();
    argument.push(TaxQID); //Name


    let IsTaxFree = '';
    if ($("#checkboxIsTaxFree").is(':checked'))
        IsTaxFree = true;
    else
        IsTaxFree = false;
    argument.push(IsTaxFree);


    let MaxQuantity = jQuery('#inputMaxQuantity').val();
    argument.push(MaxQuantity); //Name

    let MinQuantity = jQuery('#inputMinQuantity').val();
    argument.push(MinQuantity); //Name

    let GenerateDayCount = jQuery('#inputGenerateDayCount').val();
    argument.push(GenerateDayCount); //Name

    let IsStoped = '';
    if ($("#checkboxIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);

    let GPC = jQuery('#inputGPC').val();
    argument.push(GPC); //Name

    let GS1 = jQuery('#inputGS1').val();
    argument.push(GS1); //Name



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Items.asmx/POS_Items_Sp_Ins";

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
                ShowNewItem(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItem", "before");
            }
        }
    );
}
function ShowNewItem(result) {
    var rows = JSON.parse(result); 

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divItems", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var IsStoped = row["IsStoped"];
        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + IsStoped + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyItems').prepend(newrowdetails);

}

//update
function Item_update() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = jQuery('#inputhiddeniQID').val();

    var argument = [];

    argument.push(iQID); //iQID 0



    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID


    let ID = jQuery('#inputID').val();
    argument.push(ID);

    let Name = jQuery('#inputUName').val();
    argument.push(Name);

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Name

    let ImageUrl = jQuery('#inputImageUrl').val();
    argument.push(ImageUrl);

    let ExtensionQID = jQuery('#selectExtensionQID').val();
    argument.push(ExtensionQID); //Name

    let HasOriginNumber = '';
    if ($("#checkboxHasOriginNumber").is(':checked'))
        HasOriginNumber = true;
    else
        HasOriginNumber = false;
    argument.push(HasOriginNumber);

    let OriginNumberRegEx = jQuery('#inputOriginNumberRegEx').val();
    argument.push(OriginNumberRegEx); //Name 

    let HasBatch = '';
    if ($("#checkboxHasBatch").is(':checked'))
        HasBatch = true;
    else
        HasBatch = false;
    argument.push(HasBatch);


    let TypeQID = jQuery('#selectTypeQID').val();
    argument.push(TypeQID); //Name

    let CategoryQID = jQuery('#selectCategoryQID').val();
    argument.push(CategoryQID); //Name

    let ClassQID = jQuery('#selectClassQID').val();
    argument.push(ClassQID); //Name

    let UomQID = jQuery('#selectUomQID').val();
    argument.push(UomQID); //Name

    let PackageQID = jQuery('#selectPackageQID').val();
    argument.push(PackageQID); //Name

    let Decimal = jQuery('#inputDecimal').val();
    argument.push(Decimal); //Name


    let NumberOfValues = jQuery('#inputNumberOfValues').val();
    argument.push(NumberOfValues); //Name

    let Value1 = jQuery('#inputValue1').val();
    argument.push(Value1); //Name

    let Value2 = jQuery('#inputValue2').val();
    argument.push(Value2); //Name

    let Value3 = jQuery('#inputValue3').val();
    argument.push(Value3); //Name

    let TaxQID = jQuery('#selectTaxQID').val();
    argument.push(TaxQID); //Name


    let IsTaxFree = '';
    if ($("#checkboxIsTaxFree").is(':checked'))
        IsTaxFree = true;
    else
        IsTaxFree = false;
    argument.push(IsTaxFree);


    let MaxQuantity = jQuery('#inputMaxQuantity').val();
    argument.push(MaxQuantity); //Name

    let MinQuantity = jQuery('#inputMinQuantity').val();
    argument.push(MinQuantity); //Name

    let GenerateDayCount = jQuery('#inputGenerateDayCount').val();
    argument.push(GenerateDayCount); //Name

    let IsStoped = '';
    if ($("#checkboxIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);

    let GPC = jQuery('#inputGPC').val();
    argument.push(GPC); //Name

    let GS1 = jQuery('#inputGS1').val();
    argument.push(GS1); //Name




    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Items.asmx/POS_Items_Sp_Upd";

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
                Item_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divItem", "before");
            }
        }
    );

}

//delete
function Item_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Item_Delete_confirm() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = $('#inputhiddeniQID').val();
    var argument = [];

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Pos/Items.asmx/POS_Items_Sp_Del";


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
                Item_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//clear
function cleardata() {
    $('#inputhiddeniQID').val('');

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#inputDescription').val('');
    jQuery('#selectAccountantQID').val('');
    jQuery('#selectCurrencyQID').val('');
    $("#checkboxIsActive").prop("checked", false);
    jQuery('#inputLevels').val('');
    jQuery('#inputSettings').val('');
    jQuery('#inputValidator').val('');




    $("#checkboxGenerateUID").prop("checked", false);

    //trackingtab
    jQuery('#labeliQID').text('');
    jQuery('#labeliAccountQID').text('');
    jQuery('#labeliEntry').text('');
    jQuery('#labeliEntryTime').text('');
    jQuery('#labeliEntrySystem').text('');
    jQuery('#labeliEntryDevice').text('');
    jQuery('#labeliModify').text('');
    jQuery('#labeliModifyTime').text('');
    jQuery('#labeliModifySystem').text('');
    jQuery('#labeliModifyDevice').text('');
}

//init
function InitItem() {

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
                Item_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewItems() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
    let IsPerson = $('#checkboxIsPerson').val();
    if (IsPerson === 'on' || IsPerson === 'ON') {
        $('#selectStoreQID').prop('disabled', false);
    }
    else
    {
        $('#selectStoreQID').prop('disabled', true);
    }
    


}

function selectAccountantCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountantQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAccountantQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ContactQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";
    //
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
                initAccountantCommands(response.d);
                $("#loadAccountantQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAccountantQID", "after");
            }
        });


}

function initAccountantCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAccountantQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAccountantQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAccountantQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAccountantQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AccountantQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        AccountantQIDoption += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
    }
    jQuery('#optgroupAccountantQIDoption').append(AccountantQIDoption);
    $("#selectAccountantQID").val('');
}

function selectCurrencyCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCurrencyQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadCurrencyQID").addClass(["d-none"]);
        return;
    }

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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";
    //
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
                initCurrencyCommands(response.d);
                $("#loadCurrencyQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectCurrencyQID", "after");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupCurrencyQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectCurrencyQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupCurrencyQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let CurrencyQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        CurrencyQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupCurrencyQIDoption').append(CurrencyQIDoption);
    $("#selectCurrencyQID").val('');
}
