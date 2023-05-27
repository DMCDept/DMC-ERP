jQuery(window).ready(
    function () {
        InitProduct_Copy();
    }
);

//Save
function Product_Copies_Save() {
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

    let ProductQID = jQuery('#SelectProduct').val();
    let SID = $('#inputhiddenProduct_Copy').val();
    let event = '';

    if (SID === '') {
        argument.push(ProductQID);//ProductQID   0
        argument.push('');//SID   1
        event = 'Insert';
    }
    else {
        argument.push(ProductQID);//ProductQID  0
        argument.push(ProductQID);//ProductQIDOld 1
        argument.push(SID);//SID  2
        argument.push(SID);//SIDOld 3
        event = 'Update';
    }
    getProductName(ProductQID);


    let iVID = jQuery('#inputiVID').val();
    argument.push(iVID);//iVID    4

    var ID = jQuery('#inputID').val();
    argument.push(ID);//ID     5

    let OriginNumber = jQuery('#inputOriginNumber').val();
    argument.push(OriginNumber);//OriginNumber    6

    let ImageUrl = jQuery('#inputImageUrl').val();
    argument.push(ImageUrl);//ImageUrl    7

    //let StoreQID = jQuery('#SelectStore').val();
    argument.push(''); //StoreQID   8
    //getStoreName(StoreQID);

    argument.push('');//iModify     9

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Wrm/Product_Copies.asmx/iWrm_Product_Copies_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Product_Copies.asmx/iWrm_Product_Copies_Sp_Upd";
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
                if (SID === '') ShowNewProduct_Copy(response.d);
                else UpdateProduct_CopyRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Product Copy Saved Successfully!', "Success", "#divProduct_Copy", "before");
                else AlertDissmissalText('Product Copy Updated Successfully!', "Success", "#divProduct_Copy", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Copy", "before");
            }
        });
}

function getProductName(ProductQID) {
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
    argument.push(ProductQID); //iQID
    argument.push(''); //RootQID
    argument.push(''); //ExtensionQID
    argument.push(''); //TypeQID
    argument.push(''); //CategoryQID
    argument.push(''); //ClassQID
    argument.push(''); //SeasonQID
    argument.push(''); //FamilyQID
    argument.push(''); //BrandQID
    argument.push(''); //MaterialQID
    argument.push(''); //DegreeQID
    argument.push(''); //VendorQID
    argument.push(''); //OriginQID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry";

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
                initProductName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Copy", "before");
            }
        });


}

function initProductName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Copy", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ProductQID = row["iQID"];
    var ProductQID_Name = row["Name"];

    $('#inputhiddenProductName').val(ProductQID_Name);
}

////uncertain!!!
//function getStoreName(StoreQID) {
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
//    argument.push(StoreQID);//iQID
//    argument.push('');//BirthZoneQID
//    argument.push('');//MaritalQID
//    argument.push('');//ReligionQID
//    argument.push('');//NationalityQID
//    argument.push('');//MilitaryQID
//    argument.push('');//BusinessQID
//    argument.push('');//BloodGroupQID
//    argument.push('');//JobQID
//    argument.push('');//SecondNationalityQID
//    argument.push('');//ZoneQID
//    argument.push('');//ClassQID
//    argument.push('');//CategoryQID
//    argument.push('');//DivisionQID
//    argument.push('');//SectorQID
//    argument.push('');//SectionQID
//    argument.push('');//GroupQID
//    argument.push('');//TemplateQID
//    argument.push('');//RepQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_StoresQry";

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
//                initStoreName(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#divProduct_Copy", "before");
//            }
//        });


//}

//function initStoreName(result) {
//    var rows = JSON.parse(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divProduct_Copy", "before");
//        return;
//    }

//    let stringRow = JSON.stringify(rows.iData[0]);
//    let row = JSON.parse(stringRow);


//    var StoreQID = row["iQID"];
//    var StoreQID_Name = row["Name"];

//    $('#inputhiddenStoreName').val(StoreQID_Name);
//}
////

function ShowNewProduct_Copy(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Copy", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ProductQID = row["ProductQID"];
        var SID = row["SID"];
        var StoreQID = row["StoreQID"];
        var iVID = row["iVID"];
        var ID = row["ID"];
        var ProductQID_Name = row["ProductQID_Name"];
        //var StoreQID_Name = row["StoreQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ProductQID + '-' + SID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + SID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
       // newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + SID + '-StoreQID_NameField">' + StoreQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + SID + '-iVIDField">' + iVID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + SID + '-IDField">' + ID + '</td>';
               
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + SID + '" onclick="Product_Copies_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + SID + '" onclick="Product_Copies_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyProduct_Copy').prepend(newrowdetails);

}

function UpdateProduct_CopyRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    let ProductQID = row[0];    
    let SID = row[2];
    var iVID = row[4];
    var ID = row[5];

    $('#inputhiddenProduct').val(ProductQID);
    $('#inputhiddenProduct_Copy').val(SID);
    var UpdRow = jQuery('#' + ProductQID + '-' + SID + '-tr');
        
    let ProductQID_Name = $('#inputhiddenProductName').val();
   // let StoreQID = row[6];    
    //let StoreQID_Name = $('#inputhiddenStoreName').val();
    

    UpdRow.find('#' + ProductQID + '-' + SID + '-ProductQID_NameField').text(ProductQID_Name);
   // UpdRow.find('#' + ProductQID + '-' + SID + '-StoreQID_NameField').text(StoreQID_Name);
    UpdRow.find('#' + ProductQID + '-' + SID + '-iVIDField').text(iVID);
    UpdRow.find('#' + ProductQID + '-' + SID + '-IDField').text(ID);
}

//Delete
function Product_Copies_Delete() {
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


    let ProductQID = $('#inputhiddenProduct').val();
    let SID = $('#inputhiddenProduct_Copy').val();


    argument.push(ProductQID);//ProductQID 
    argument.push(SID);//SID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Product_Copies.asmx/iWrm_Product_Copies_Sp_Del";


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
                $('#inputhiddenProduct_Copy').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Product Copy, it is Already Used!', "Danger", "#divProduct_Copy", "before");
                else {
                    Product_Copies_Qry('Search');
                    AlertDissmissalText('Product Copy Deleted Successfully!', "Warning", "#divProduct_Copy", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Copy", "before");
            }
        });

}

function DeleteProduct_Copy(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Copy", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ProductQID = row["ProductQID"];
    let SID = row["SID"];
    $('#inputhiddenProduct').val(ProductQID);    
    $('#inputhiddenProduct_Copy').val(SID);

}

//Qry
function Product_Copies_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Product_CopiesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//ProductQID 
    argument.push('');//SID 
   // argument.push('');//StoreQID 
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Copies.asmx/iWrm_Product_Copies_Sp_Qry";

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
                ShowProduct_CopyResults(response.d);
                ShowProduct_Copy(response.d);
                $("#Product_CopiesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Copy", "before");
            }
        });


}

function ShowProduct_CopyResults(result) {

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
        AlertDissmissalText(msg, cls, "#divProduct_Copy", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowProduct_Copy(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyProduct_Copy').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Copy", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ProductQID = row["ProductQID"];
        var SID = row["SID"];
        //var StoreQID = row["StoreQID"];
        var iVID = row["iVID"];
        var ID = row["ID"];
        var ProductQID_Name = row["ProductQID_Name"];
       // var StoreQID_Name = row["StoreQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ProductQID + '-' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + SID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
       // rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + SID + '-StoreQID_NameField">' + StoreQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + SID + '-iVIDField">' + iVID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + SID + '-IDField">' + ID + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + SID + '" onclick="Product_Copies_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + SID + '" onclick="Product_Copies_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyProduct_Copy').append(rowdetails);

}


//View
function Product_Copies_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ProductQID = Argus[0];
    let SID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ProductQID);//ProductQID
    argument.push(SID);//SID
   // argument.push('');//StoreQID    
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Copies.asmx/iWrm_Product_Copies_Sp_Qry";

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
                    ViewProduct_Copy(response.d);
                    ViewSelectCommands(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteProduct_Copy(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Copy", "before");
            }
        });


}

function ViewProduct_Copy(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Copy", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var ProductQID = row["ProductQID"];
    var SID = row["SID"];
    var iVID = row["iVID"];
    var ID = row["ID"];
    var OriginNumber = row["OriginNumber"];
    var ImageUrl = row["ImageUrl"];
    var StoreQID = row["StoreQID"];  
    var iAccountQID = row["iAccountQID"];
    var ProductQID_Name = row["ProductQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenProduct_Copy').val(SID);
    $('#inputhiddenProductName').val(ProductQID_Name);
   // $('#inputhiddenStoreName').val(StoreQID_Name);
    
        
    var basicDiv = jQuery('#basictab');

    //basictab   
    basicDiv.find('#inputiVID').val(iVID); 
    basicDiv.find('#inputID').val(ID); 
   // basicDiv.find('#inputImageUrl').val(ImageUrl); 
    basicDiv.find('#inputOriginNumber').val(OriginNumber);
   
    //systemtab
    jQuery('#labelSID').text(SID);
    jQuery('#labelProductQID').text(ProductQID);
    jQuery('#labelStoreQID').text(StoreQID);
    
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
        AlertDissmissalText(msg, cls, "#divProduct_Copy", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ProductQID = row["ProductQID"];
    var ProductQID_Name = row["ProductQID_Name"];
    var StoreQID = row["StoreQID"];
   // var StoreQID_Name = row["StoreQID_Name"];

    
         
        let productoption = '<optgroup id="optgroupSelectedproductoptions" label="Selected Product">\n';
        productoption += '<option value="' + ProductQID + '">' + ProductQID_Name + '</option>\n';
        productoption += '</optgroup>';
        jQuery('#SelectProduct').prepend(productoption);
        jQuery('#SelectProduct').val(ProductQID);
        $("#SelectProduct").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
     

    
        //let storesoption = '<optgroup id="optgroupSelectedstoresoptions" label="Selected Store">\n';
        //storesoption += '<option value="' + StoreQID + '">' + StoreQID_Name + '</option>\n';
        //storesoption += '</optgroup>';
        //jQuery('#SelectStore').prepend(storesoption);
        //jQuery('#SelectStore').val(StoreQID);
        //$("#SelectStore").change(function () {
        //    $(this).children("option:selected").val();
        //});
      
}

//Clear
function clearForm() {
    var basicDataDiv = jQuery('#basictab');
    basicDataDiv.find('#inputiVID').val('');
    basicDataDiv.find('#inputID').val('');
    //basicDataDiv.find('#inputImageUrl').val('');
    basicDataDiv.find('#inputOriginNumber').val('');
      

    jQuery('#SelectProduct').val('');
    $("#SelectProduct").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedproductoptions").remove();

    //jQuery('#SelectStore').val('');
    //$("#SelectStore").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});
    //$("#optgroupSelectedstoresoptions").remove();

   
     $('#inputhiddenProduct_Copy').val('');
}

//init
function InitProduct_Copy() {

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
                Product_Copies_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

