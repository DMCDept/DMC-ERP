
//  (Select[BarCode] From[POS].[BarCodes] Where[BarCode] = T.[BarCode]) As[BarCode_BarCode]
function SelectBarCodeCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadBarCode').removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//BarCode
    //if (faltyValue(ItemQID))
    //    argument.push('');
    //else
    //    argument.push(ItemQID);//ItemQID
    argument.push('');//ItemQID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//BatchID
    argument.push('');//BatchSID
    argument.push('');//ExtensionQID
    argument.push('');//ValueQID
    argument.push('');//CopyID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By BarCode');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/BarCodes.asmx/POS_BarCodes_Sp_Qry";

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
                initBarCodeCommands(response.d);
                $('#loadBarCode').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBarCode", "after");
            }
        });


}

function initBarCodeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectBarCode').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectBarCode", "after");
        return;
    }

    jQuery('#optgroupBarCodeoptions').remove();

    let BarCodeoption = '<optgroup id="optgroupBarCodeoptions" label="BarCode List">\n';

    if (rows.iData.length === 0) {
        BarCodeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let BarCode = row["BarCode"];
        //let ItemQID = row["ItemQID"];
        BarCodeoption += '<option value="' + BarCode + '">' + BarCode + '</option>\n';
    }
    BarCodeoption += '</optgroup>';
    jQuery('#SelectBarCode').append(BarCodeoption);
}

//   (Select[Name] From[POS].[Currencies] Where[iQID] = T.[CurrencyQID]) As[CurrencyQID_Name]
function selectCurrenciesCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadCurrencies').removeClass(["d-none"]);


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
    argument.push('Order By Name');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Currencies.asmx/POS_Currencies_Sp_Qry";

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
                initCurrenciesCommands(response.d);
                $('#loadCurrencies').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCurrencies", "after");
            }
        });


}

function initCurrenciesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectCurrencies').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCurrencies", "after");
        return;
    }

    jQuery('#optgroupCurrenciesoptions').remove();

    let Currenciesoption = '<optgroup id="optgroupCurrenciesoptions" label="Currencies List">\n';

    if (rows.iData.length === 0) {
        Currenciesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        Currenciesoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Currenciesoption += '</optgroup>';
    jQuery('#SelectCurrencies').append(Currenciesoption);
}


//(Select[Name] From[POS].[Items] Where[iQID] = T.[ItemQID]) As[ItemQID_Name]
function selectItemsCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadItems').removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ExtensionQID
    argument.push('');//TypeQID
    argument.push('');//CategoryQID
    argument.push('');//ClassQID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name');//Order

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
                initItemsCommands(response.d);
                $('#loadItems').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectItems", "after");
            }
        });


}

function initItemsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectItems').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectItems", "after");
        return;
    }

    jQuery('#optgroupItemsoptions').remove();

    let Itemsoption = '<optgroup id="optgroupItemsoptions" label="Item List">\n';

    if (rows.iData.length === 0) {
        Itemsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        Itemsoption += '<option value="' + iQID + '">' + iUID +' - '+ Name + '</option>\n';
    }
    Itemsoption += '</optgroup>';
    jQuery('#SelectItems').append(Itemsoption);
    //SelectBarCodeCommands(Itemsoption);
    //selectItem_CopiesCommands(Itemsoption);
}


//   (Select[Name] From[POS].[Extension_Values] Where[iQID] = T.[ValueQID]) As[ValueQID_Name]
function selectExtension_ValuesCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    if (argu !== 'Load') { return; }
    $('#loadExtension_Values').removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    //if (faltyValue(ExtensionQID))
    //    argument.push('');
    //else
    //    argument.push(ExtensionQID);//ExtensionQID
    argument.push('');//ExtensionQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Extension_Values.asmx/POS_Extension_Values_Sp_Qry";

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
                initExtension_ValuesCommands(response.d);
                $('#loadExtension_Values').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectExtension_Values", "after");
            }
        });


}

function initExtension_ValuesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectExtension_Values').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectExtension_Values", "after");
        return;
    }

    jQuery('#optgroupExtension_Valuesoptions').remove();

    let Extension_Valuesoption = '<optgroup id="optgroupExtension_Valuesoptions" label="Extension Value List">\n';

    if (rows.iData.length === 0) {
        Extension_Valuesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ExtensionQID = row["ExtensionQID"];
        let Name = row["Name"];
        Extension_Valuesoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Extension_Valuesoption += '</optgroup>';
    jQuery('#SelectExtension_Values').append(Extension_Valuesoption);
}


//  (Select[Name] From[POS].[Extensions] Where[iQID] = T.[ExtensionQID]) As[ExtensionQID_Name]
function selectExtensionsCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadExtensions').removeClass(["d-none"]);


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
    argument.push('Order By Name');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Extensions.asmx/POS_Extensions_Sp_Qry";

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
                initExtensionsCommands(response.d);
                $('#loadExtensions').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectExtensions", "after");
            }
        });


}

function initExtensionsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectExtensions').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectExtensions", "after");
        return;
    }

    jQuery('#optgroupExtensionsoptions').remove();

    let Extensionsoption = '<optgroup id="optgroupExtensionsoptions" label="Extension List">\n';

    if (rows.iData.length === 0) {
        Extensionsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        Extensionsoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Extensionsoption += '</optgroup>';
    jQuery('#SelectExtensions').append(Extensionsoption);
    //selectExtension_ValuesCommands(Extensionsoption);
}


// (Select[OriginNumber] From[POS].[Item_Copies] Where[ItemQID] = T.[ItemQID] And[SID] = T.[CopyID]) As[CopyID_OriginNumber]
function selectItem_CopiesCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadItem_Copies').removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    //if (faltyValue(ItemQID))
    //    argument.push('');
    //else
    //    argument.push(ItemQID);//ItemQID
    argument.push('');//ItemQID
    argument.push('');//SID
    argument.push('');//StoreQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By OriginNumber');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Item_Copies.asmx/POS_Item_Copies_Sp_Qry";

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
                initItem_CopiesCommands(response.d);
                $('#loadItem_Copies').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectItem_Copies", "after");
            }
        });


}

function initItem_CopiesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectItem_Copies').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectItem_Copies", "after");
        return;
    }

    jQuery('#optgroupItem_Copiesoptions').remove();

    let Item_Copiesoption = '<optgroup id="optgroupItem_Copiesoptions" label="Item Copy List">\n';

    if (rows.iData.length === 0) {
        Item_Copiesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let ItemQID = row["ItemQID"];
        let SID = row["SID"];
        let OriginNumber = row["OriginNumber"];
        Item_Copiesoption += '<option value="' + SID + '">' + OriginNumber + '</option>\n';
    }
    Item_Copiesoption += '</optgroup>';
    jQuery('#SelectItem_Copies').append(Item_Copiesoption);
}


//   (Select[Name] From[POS].[Packages] Where[iQID] = T.[PackageQID]) As[PackageQID_Name]
function selectPackagesCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadPackages').removeClass(["d-none"]);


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
    argument.push('Order By Name');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Packages.asmx/POS_Packages_Sp_Qry";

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
                initPackagesCommands(response.d);
                $('#loadPackages').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectPackages", "after");
            }
        });


}

function initPackagesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectPackages').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectPackages", "after");
        return;
    }

    jQuery('#optgroupPackagesoptions').remove();

    let Packagesoption = '<optgroup id="optgroupPackagesoptions" label="Packages List">\n';

    if (rows.iData.length === 0) {
        Packagesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        Packagesoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Packagesoption += '</optgroup>';
    jQuery('#SelectPackages').append(Packagesoption);
}


// (Select[Description] From[POS].[Price_Tiers] Where[iQID] = T.[PriceQID]) As[PriceQID_Description]
function selectPrice_TiersCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadPrice_Tiers').removeClass(["d-none"]);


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
    argument.push('Order By Description');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Price_Tiers.asmx/POS_Price_Tiers_Sp_Qry";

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
                initPrice_TiersCommands(response.d);
                $('#loadPrice_Tiers').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectPrice_Tiers", "after");
            }
        });


}

function initPrice_TiersCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectPrice_Tiers').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectPrice_Tiers", "after");
        return;
    }

    jQuery('#optgroupPrice_Tiersoptions').remove();

    let Price_Tiersoption = '<optgroup id="optgroupPrice_Tiersoptions" label="Price Tier List">\n';

    if (rows.iData.length === 0) {
        Price_Tiersoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Description = row["Description"];
        Price_Tiersoption += '<option value="' + iQID + '">' + Description + '</option>\n';
    }
    Price_Tiersoption += '</optgroup>';
    jQuery('#SelectPrice_Tiers').append(Price_Tiersoption);
}



//   (Select[Name] From[POS].[Units_Of_Measure] Where[iQID] = T.[UomQID]) As[UomQID_Name]
function selectUOMCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadUOM').removeClass(["d-none"]);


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
    argument.push('Order By Name');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Units_Of_Measure.asmx/POS_Units_Of_Measure_Sp_Qry";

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
                initUOMCommands(response.d);
                $('#loadUOM').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectUOM", "after");
            }
        });


}

function initUOMCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectUOM').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectUOM", "after");
        return;
    }

    jQuery('#optgroupUOMoptions').remove();

    let UOMoption = '<optgroup id="optgroupUOMoptions" label="Unit Of Measure List">\n';

    if (rows.iData.length === 0) {
        UOMoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let Description = row["Description"];
        UOMoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    UOMoption += '</optgroup>';
    jQuery('#SelectUOM').append(UOMoption);
}



    //filters
    //filter Items
function FilterByItemsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    
    $('#loadFilterByItems').removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ExtensionQID
    argument.push('');//TypeQID
    argument.push('');//CategoryQID
    argument.push('');//ClassQID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name');//Order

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
                initfilterItemsCommands(response.d);
                $('#loadFilterByItems').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByItems", "after");
            }
        });


}

function initfilterItemsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#FilterByItems').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByItems", "after");
        return;
    }

    jQuery('#optgroupItemsfilteroptions').remove();

    let Itemsfilteroption = '<optgroup id="optgroupItemsfilteroptions" label="Item List">\n';

    if (rows.iData.length === 0) {
        Itemsfilteroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        Itemsfilteroption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    Itemsfilteroption += '</optgroup>';
    jQuery('#FilterByItems').append(Itemsfilteroption);
}


//filter price tiers
function FilterByPriceTiersCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $('#loadFilterByPriceTiers').removeClass(["d-none"]);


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
    argument.push('Order By Description');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Price_Tiers.asmx/POS_Price_Tiers_Sp_Qry";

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
                initfilterPrice_TiersCommands(response.d);
                $('#loadFilterByPriceTiers').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByPriceTiers", "after");
            }
        });


}

function initfilterPrice_TiersCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#FilterByPriceTiers').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByPriceTiers", "after");
        return;
    }

    jQuery('#optgroupPrice_Tiersfilteroptions').remove();

    let Price_Tiersfilteroption = '<optgroup id="optgroupPrice_Tiersfilteroptions" label="Price Tier List">\n';

    if (rows.iData.length === 0) {
        Price_Tiersfilteroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Description = row["Description"];
        Price_Tiersfilteroption += '<option value="' + iQID + '">' + Description + '</option>\n';
    }
    Price_Tiersfilteroption += '</optgroup>';
    jQuery('#FilterByPriceTiers').append(Price_Tiersfilteroption);
    
}

