using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Store
{
    /// <summary>
    /// Summary description for Transactions
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transactions : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transactions()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPOS_Transactions_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Guid? ReceiptQID = null;
            if (Data[2].Length != 0)
                ReceiptQID = new Guid(Data[2]);

            System.Guid? ReasonQID = null;
            if (Data[3].Length != 0)
                ReasonQID = new Guid(Data[3]);

            System.Guid? StoreQID = null;
            if (Data[4].Length != 0)
                StoreQID = new Guid(Data[4]);

            System.Guid? CashierQID = null;
            if (Data[5].Length != 0)
                CashierQID = new Guid(Data[5]);

            System.Guid? CustomerQID = null;
            if (Data[6].Length != 0)
                CustomerQID = new Guid(Data[6]);

            System.Guid? PriceTierQID = null;
            if (Data[7].Length != 0)
                PriceTierQID = new Guid(Data[7]);

            System.Guid? TaxQID = null;
            if (Data[8].Length != 0)
                TaxQID = new Guid(Data[8]);

            System.Guid? CurrencyQID = null;
            if (Data[9].Length != 0)
                CurrencyQID = new Guid(Data[9]);

            System.Guid? ManualDiscountQID = null;
            if (Data[10].Length != 0)
                ManualDiscountQID = new Guid(Data[10]);

            System.Guid? CustomerDiscountQID = null;
            if (Data[11].Length != 0)
                CustomerDiscountQID = new Guid(Data[11]);

            System.Guid? PromotionDiscountQID = null;
            if (Data[12].Length != 0)
                PromotionDiscountQID = new Guid(Data[12]);

            System.Guid? CouponQID = null;
            if (Data[13].Length != 0)
                CouponQID = new Guid(Data[13]);

            System.Guid? VoucherQID = null;
            if (Data[14].Length != 0)
                VoucherQID = new Guid(Data[14]);

            System.Guid? PointQID = null;
            if (Data[15].Length != 0)
                PointQID = new Guid(Data[15]);

            System.Guid? OriginalRegisterQID = null;
            if (Data[16].Length != 0)
                OriginalRegisterQID = new Guid(Data[16]);

            System.Guid? OriginalTransactionQID = null;
            if (Data[17].Length != 0)
                OriginalTransactionQID = new Guid(Data[17]);

            System.Guid? WarehouseQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                WarehouseQID = new Guid(Data[18]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[19].Length != 0)
                Top = Data[19];

            System.String Where = null;
            if (Data[20].Length != 0)
                Where = Data[20];


            System.String Keyword = null;
            if (Data[21].Length != 0)
                Keyword = Data[21];


            System.String Order = null;
            if (Data[22].Length != 0)
                Order = Data[22];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Store.POS_Transactions transactions = new iCore.Store.POS_Transactions(Hallmark);


            #region Transactions
            try
            {
                #region POS_Transactions_Sp_Qry  
                transactions.POS_Transactions_Sp_Qry_Standard(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    RegisterQID,
                    TransactionQID,
                    ReceiptQID,
                    ReasonQID,
                    StoreQID,
                    CashierQID,
                    CustomerQID,PriceTierQID,
                    TaxQID,
                    CurrencyQID,
                    ManualDiscountQID,
                    CustomerDiscountQID,
                    PromotionDiscountQID,
                    CouponQID,
                    VoucherQID,
                    PointQID,
                    OriginalRegisterQID,
                    OriginalTransactionQID,
                    WarehouseQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in transactions.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("Total") ||
                        dc.ColumnName.Contains("Generated") ||
                        dc.ColumnName.Contains("Available") ||
                        dc.ColumnName.Contains("Manual") ||
                        dc.ColumnName.Contains("Percentage") ||
                        dc.ColumnName.Contains("After") ||
                        dc.ColumnName.Contains("Before") ||
                        dc.ColumnName == "Quantity" ||
                        dc.ColumnName == "Price" ||
                        dc.ColumnName == "NetPrice" ||
                        dc.ColumnName == "TotalDiscount" ||
                        dc.ColumnName == "TotalDiscountPercentage" ||
                        dc.ColumnName == "ItemTaxes" ||
                        dc.ColumnName == "TaxPercentage" ||
                        dc.ColumnName == "LocalFund" ||
                        dc.ColumnName == "Fund" ||
                        dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            //#region TotalRecordsNo
            //int TotalRecordsNo = 0;

            //try
            //{
            //    #region POS_Transactions_Fn_Count  
            //    TotalRecordsNo = transactions.POS_Transactions_Fn_Count(null,null);
            //    #endregion
            //}
            //catch (Exception e)
            //{
            //    result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
            //    return result;
            //}


            //#endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region POS_Transactions_Sp_Qry_Count_Standard  
                transactions.POS_Transactions_Sp_Qry_Count_Standard(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                    RegisterQID,
                                    TransactionQID,
                                    ReceiptQID,
                                    ReasonQID,
                                    StoreQID,
                                    CashierQID,
                                    CustomerQID,
                                    PriceTierQID,
                                    TaxQID,
                                    CurrencyQID,
                                    ManualDiscountQID,
                                    CustomerDiscountQID,
                                    PromotionDiscountQID,
                                    CouponQID,
                                    VoucherQID,
                                    PointQID,
                                    OriginalRegisterQID,
                                    OriginalTransactionQID,
                                    WarehouseQID,
                                    iAccountQID,
                                    iUser,
                                    ref iMessage,
                                    ref iMessageText,
                                    Where,
                                    Keyword,
                                    ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            //List<System.Xml.XmlNode> langs = languages.GetLanguages();

            //#region langs

            //List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            //Dictionary<string, string> langrow;

            //foreach (System.Xml.XmlNode l in langs)
            //{
            //    langrow = new Dictionary<string, string>();
            //    langrow.Add("NodeName", l.Name);
            //    langrow.Add("Name", l.Attributes["Name"].Value);
            //    langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
            //    langrow.Add("Class", l.Attributes["Class"].Value);
            //    langrow.Add("Icon", l.Attributes["Icon"].Value);
            //    langrow.Add("NativeName", l.Attributes["NativeName"].Value);
            //    langsrows.Add(langrow);
            //}
            //#endregion



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            //result += ",\"iDataLang\":";
            //result += Js.Serialize(langsrows);
            //result += ",\"TotalRecordsNo\":";
            //result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPOS_Transactions_Sp_ViewDetails(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Guid? ReceiptQID = null;
            if (Data[2].Length != 0)
                ReceiptQID = new Guid(Data[2]);

            System.Guid? ReasonQID = null;
            if (Data[3].Length != 0)
                ReasonQID = new Guid(Data[3]);

            System.Guid? StoreQID = null;
            if (Data[4].Length != 0)
                StoreQID = new Guid(Data[4]);

            System.Guid? CashierQID = null;
            if (Data[5].Length != 0)
                CashierQID = new Guid(Data[5]);

            System.Guid? CustomerQID = null;
            if (Data[6].Length != 0)
                CustomerQID = new Guid(Data[6]);

            System.Guid? PriceTierQID = null;
            if (Data[7].Length != 0)
                PriceTierQID = new Guid(Data[7]);

            System.Guid? TaxQID = null;
            if (Data[8].Length != 0)
                TaxQID = new Guid(Data[8]);

            System.Guid? CurrencyQID = null;
            if (Data[9].Length != 0)
                CurrencyQID = new Guid(Data[9]);

            System.Guid? ManualDiscountQID = null;
            if (Data[10].Length != 0)
                ManualDiscountQID = new Guid(Data[10]);

            System.Guid? CustomerDiscountQID = null;
            if (Data[11].Length != 0)
                CustomerDiscountQID = new Guid(Data[11]);

            System.Guid? PromotionDiscountQID = null;
            if (Data[12].Length != 0)
                PromotionDiscountQID = new Guid(Data[12]);

            System.Guid? CouponQID = null;
            if (Data[13].Length != 0)
                CouponQID = new Guid(Data[13]);

            System.Guid? VoucherQID = null;
            if (Data[14].Length != 0)
                VoucherQID = new Guid(Data[14]);

            System.Guid? PointQID = null;
            if (Data[15].Length != 0)
                PointQID = new Guid(Data[15]);

            System.Guid? OriginalRegisterQID = null;
            if (Data[16].Length != 0)
                OriginalRegisterQID = new Guid(Data[16]);

            System.Guid? OriginalTransactionQID = null;
            if (Data[17].Length != 0)
                OriginalTransactionQID = new Guid(Data[17]);

            System.Guid? WarehouseQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                WarehouseQID = new Guid(Data[18]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String iSID = null;
            System.String iETAJSON = null;
            System.String iDocumentContent = null;

            System.String Top = null;
            if (Data[19].Length != 0)
                Top = Data[19];

            System.String Where = null;
            if (Data[20].Length != 0)
                Where = Data[20];


            System.String Keyword = null;
            if (Data[21].Length != 0)
                Keyword = Data[21];


            System.String Order = null;
            if (Data[22].Length != 0)
                Order = Data[22];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Store.POS_Transactions transactions = new iCore.Store.POS_Transactions(Hallmark);


            #region Transactions
            try
            {
                #region POS_Transactions_Sp_Qry  
                transactions.POS_Transactions_Sp_Qry_Standard(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    RegisterQID,
                    TransactionQID,
                    ReceiptQID,
                    ReasonQID,
                    StoreQID,
                    CashierQID,
                    CustomerQID, PriceTierQID,
                    TaxQID,
                    CurrencyQID,
                    ManualDiscountQID,
                    CustomerDiscountQID,
                    PromotionDiscountQID,
                    CouponQID,
                    VoucherQID,
                    PointQID,
                    OriginalRegisterQID,
                    OriginalTransactionQID,
                    WarehouseQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in transactions.Columns)
                {
                    if (!AcceptDetails(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("Total") ||
                        dc.ColumnName.Contains("Generated") ||
                        dc.ColumnName.Contains("Available") ||
                        dc.ColumnName.Contains("Manual") ||
                        dc.ColumnName.Contains("Percentage") ||
                        dc.ColumnName.Contains("After") ||
                        dc.ColumnName.Contains("Before") ||
                        dc.ColumnName == "Quantity" ||
                        dc.ColumnName == "Price" ||
                        dc.ColumnName == "NetPrice" ||
                        dc.ColumnName == "TotalDiscount" ||
                        dc.ColumnName == "TotalDiscountPercentage" ||
                        dc.ColumnName == "ItemTaxes" ||
                        dc.ColumnName == "TaxPercentage" ||
                        dc.ColumnName == "LocalFund" ||
                        dc.ColumnName == "Fund" ||
                        dc.ColumnName == "Remainder" ||
                        dc.ColumnName == "LocalRemainder" ||
                        dc.ColumnName == "CurrencyRate" ||
                        dc.ColumnName == "LocalItemTaxes" ||
                        dc.ColumnName == "LocalItemDiscount" ||
                        dc.ColumnName == "ItemDiscount" ||
                        dc.ColumnName == "LocalCustomerDiscount" ||
                        dc.ColumnName == "LocalPromotionDiscount" ||
                        dc.ColumnName == "Discount" ||
                        dc.ColumnName == "Rounding" ||
                        dc.ColumnName == "LocalRounding" ||
                        dc.ColumnName == "LocalPromotionDiscount" ||
                        dc.ColumnName == "CustomerDiscount" ||
                        dc.ColumnName == "PromotionDiscount" ||
                        dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion

            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (RegisterQID != null && TransactionQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[POS].[Transactions]", RegisterQID, TransactionQID, null, null, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"iDataLocalize\":";
            result += Js.Serialize(Localizerows);

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPOS_Transactions_Sp_ViewETADetails(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Guid? ReceiptQID = null;
            if (Data[2].Length != 0)
                ReceiptQID = new Guid(Data[2]);

            System.Guid? ReasonQID = null;
            if (Data[3].Length != 0)
                ReasonQID = new Guid(Data[3]);

            System.Guid? StoreQID = null;
            if (Data[4].Length != 0)
                StoreQID = new Guid(Data[4]);

            System.Guid? CashierQID = null;
            if (Data[5].Length != 0)
                CashierQID = new Guid(Data[5]);

            System.Guid? CustomerQID = null;
            if (Data[6].Length != 0)
                CustomerQID = new Guid(Data[6]);

            System.Guid? PriceTierQID = null;
            if (Data[7].Length != 0)
                PriceTierQID = new Guid(Data[7]);

            System.Guid? TaxQID = null;
            if (Data[8].Length != 0)
                TaxQID = new Guid(Data[8]);

            System.Guid? CurrencyQID = null;
            if (Data[9].Length != 0)
                CurrencyQID = new Guid(Data[9]);

            System.Guid? ManualDiscountQID = null;
            if (Data[10].Length != 0)
                ManualDiscountQID = new Guid(Data[10]);

            System.Guid? CustomerDiscountQID = null;
            if (Data[11].Length != 0)
                CustomerDiscountQID = new Guid(Data[11]);

            System.Guid? PromotionDiscountQID = null;
            if (Data[12].Length != 0)
                PromotionDiscountQID = new Guid(Data[12]);

            System.Guid? CouponQID = null;
            if (Data[13].Length != 0)
                CouponQID = new Guid(Data[13]);

            System.Guid? VoucherQID = null;
            if (Data[14].Length != 0)
                VoucherQID = new Guid(Data[14]);

            System.Guid? PointQID = null;
            if (Data[15].Length != 0)
                PointQID = new Guid(Data[15]);

            System.Guid? OriginalRegisterQID = null;
            if (Data[16].Length != 0)
                OriginalRegisterQID = new Guid(Data[16]);

            System.Guid? OriginalTransactionQID = null;
            if (Data[17].Length != 0)
                OriginalTransactionQID = new Guid(Data[17]);

            System.Guid? WarehouseQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                WarehouseQID = new Guid(Data[18]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String iSID = null;
            System.String iETAJSON = null;
            System.String iDocumentContent = null;

            System.String Top = null;
            if (Data[19].Length != 0)
                Top = Data[19];

            System.String Where = null;
            if (Data[20].Length != 0)
                Where = Data[20];


            System.String Keyword = null;
            if (Data[21].Length != 0)
                Keyword = Data[21];


            System.String Order = null;
            if (Data[22].Length != 0)
                Order = Data[22];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Store.POS_Transactions transactions = new iCore.Store.POS_Transactions(Hallmark);


            #region Transactions
            try
            {
                #region POS_Transactions_Sp_Qry  
                transactions.POS_Transactions_Sp_Qry_Standard(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    RegisterQID,
                    TransactionQID,
                    ReceiptQID,
                    ReasonQID,
                    StoreQID,
                    CashierQID,
                    CustomerQID, PriceTierQID,
                    TaxQID,
                    CurrencyQID,
                    ManualDiscountQID,
                    CustomerDiscountQID,
                    PromotionDiscountQID,
                    CouponQID,
                    VoucherQID,
                    PointQID,
                    OriginalRegisterQID,
                    OriginalTransactionQID,
                    WarehouseQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in transactions.Columns)
                {
                    if (!AcceptDetails(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("Total") ||
                        dc.ColumnName.Contains("Generated") ||
                        dc.ColumnName.Contains("Available") ||
                        dc.ColumnName.Contains("Manual") ||
                        dc.ColumnName.Contains("Percentage") ||
                        dc.ColumnName.Contains("After") ||
                        dc.ColumnName.Contains("Before") ||
                        dc.ColumnName == "Quantity" ||
                        dc.ColumnName == "Price" ||
                        dc.ColumnName == "NetPrice" ||
                        dc.ColumnName == "TotalDiscount" ||
                        dc.ColumnName == "TotalDiscountPercentage" ||
                        dc.ColumnName == "ItemTaxes" ||
                        dc.ColumnName == "TaxPercentage" ||
                        dc.ColumnName == "LocalFund" ||
                        dc.ColumnName == "Fund" ||
                        dc.ColumnName == "Remainder" ||
                        dc.ColumnName == "LocalRemainder" ||
                        dc.ColumnName == "CurrencyRate" ||
                        dc.ColumnName == "LocalItemTaxes" ||
                        dc.ColumnName == "LocalItemDiscount" ||
                        dc.ColumnName == "ItemDiscount" ||
                        dc.ColumnName == "LocalCustomerDiscount" ||
                        dc.ColumnName == "LocalPromotionDiscount" ||
                        dc.ColumnName == "Discount" ||
                        dc.ColumnName == "Rounding" ||
                        dc.ColumnName == "LocalRounding" ||
                        dc.ColumnName == "LocalPromotionDiscount" ||
                        dc.ColumnName == "CustomerDiscount" ||
                        dc.ColumnName == "PromotionDiscount" ||
                        dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion

            iCore.ETA.iEta_Document_Submissions document_Submissions = new iCore.ETA.iEta_Document_Submissions(Hallmark);

            #region document_Submissions
            try
            {
                #region iEta_Document_Submissions_Sp_Qry  
                document_Submissions.iEta_Document_Submissions_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iAccountQID,
             RegisterQID,
             TransactionQID,
             ReceiptQID,
             null,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            List<Dictionary<string, string>> etaRows = new List<Dictionary<string, string>>();
            Dictionary<string, string> etaRow;


            foreach (System.Data.DataRow dr in document_Submissions.Rows)
            {
                etaRow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in document_Submissions.Columns)
                {
                    if (!AcceptETA(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Amount"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else
                        datastring = data.ToString();


                    etaRow.Add(dc.ColumnName, datastring);
                }

                etaRows.Add(etaRow);
            }
            #endregion

            iCore.ETA.iEta_Document_Lines_Submissions document_Lines_Submissions = new iCore.ETA.iEta_Document_Lines_Submissions(Hallmark);

            #region document_Lines_Submissions
            try
            {
                document_Lines_Submissions.iEta_Document_Lines_Submissions_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iAccountQID,
                    RegisterQID,
                    TransactionQID,
                    null,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order
                    );
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            List<Dictionary<string, string>> etaLineRows = new List<Dictionary<string, string>>();
            Dictionary<string, string> etaLineRow;

            foreach (System.Data.DataRow dr in document_Lines_Submissions.Rows)
            {
                etaLineRow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in document_Lines_Submissions.Columns)
                {
                    if (!AcceptETALines(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Amount"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else
                        datastring = data.ToString();


                    etaLineRow.Add(dc.ColumnName, datastring);
                }

                etaLineRows.Add(etaLineRow);
            }
            #endregion

            iCore.ETA.iEta_POS_Submissions POS_Submissions = new iCore.ETA.iEta_POS_Submissions(Hallmark);

            #region POS_Submissions

            try
            {
                POS_Submissions.iEta_POS_Submissions_Sp_Qry(
                ref iAffectedRowsNo,
                iSession,
                iLang,
                ref iProcess,
                RegisterQID,
                TransactionQID,
                ReceiptQID,
                null,
                iUser,
                ref iMessage,
                ref iMessageText,
                null,
                null,
                null,
                null
                );

                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;

            }

            List<Dictionary<string, string>> submissionRows = new List<Dictionary<string, string>>();
            Dictionary<string, string> submissionRow;


            foreach (System.Data.DataRow dr in POS_Submissions.Rows)
            {
                submissionRow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in POS_Submissions.Columns)
                {
                    if (!AcceptPOS_Submissions(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("Amount"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else
                        datastring = data.ToString();


                    submissionRow.Add(dc.ColumnName, datastring);
                }

                submissionRows.Add(submissionRow);
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"iETAData\":";
            result += Js.Serialize(etaRows);
            result += ",\"iETALinesData\":";
            result += Js.Serialize(etaLineRows);
            result += ",\"iPOS_Submissions\":";
            result += Js.Serialize(submissionRows);

            result += "\n}";

            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "RegisterQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "iSID": result = true; break;
                case "iVID": result = true; break;
                case "DateTime": result = true; break;
                case "Total": result = true; break;
                case "Fund": result = true; break;
                case "StartDateTime": result = true; break;
                case "EndDateTime": result = true; break;
                case "CustomerQID": result = true; break;
                case "ReceiptQID": result = true; break;
                case "WarehouseQID": result = true; break;
                case "CouponQID": result = true; break;
                case "VoucherQID": result = true; break;
                case "ForTesting": result = true; break;
                case "IsDeleted": result = true; break;
                case "IsParked": result = true; break;
                case "IsFinished": result = true; break;
                case "InShift": result = true; break;
                case "RegisterQID_Name": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "StoreQID": result = true; break;
                case "CashierQID": result = true; break;
                case "CustomerQID_Name": result = true; break;
                case "VoucherQID_Description": result = true; break;
                case "StoreQID_Name": result = true; break;
                case "CashierQID_Name": result = true; break;
                case "CouponQID_Description": result = true; break;
                case "Type": result = true; break;
                case "ReceiptQID_Name": result = true; break;
                case "Inspected": result = true; break;


                default: result = false; break;
            }
            return result;
        }

        bool AcceptDetails(string name)
        {
            bool result = false;
            switch (name)
            {
                case "RegisterQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "iSID": result = true; break;
                case "iVID": result = true; break;
                case "TransactionDateTime": result = true; break;
                case "StartDateTime": result = true; break;
                case "EndDateTime": result = true; break;
                case "DateTime": result = true; break;
                case "ReceiptQID": result = true; break;
                case "Type": result = true; break;
                case "ReferenceID": result = true; break;
                case "ReferenceDate": result = true; break;
                case "ReasonQID": result = true; break;
                case "StoreQID": result = true; break;
                case "CashierQID": result = true; break;
                case "SalesmanCount": result = true; break;
                case "CustomerQID": result = true; break;
                case "CustomerName": result = true; break;
                case "PriceTierQID": result = true; break;
                case "TaxQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "CurrencyRateID": result = true; break;
                case "CurrencyRate": result = true; break;
                case "ItemTotal": result = true; break;
                case "LocalItemTotal": result = true; break;
                case "ItemTaxes": result = true; break;
                case "LocalItemTaxes": result = true; break;
                case "ManualDiscountQID": result = true; break;
                case "ManualDiscountPercentage": result = true; break;
                case "ManualDiscount": result = true; break;
                case "LocalManualDiscount": result = true; break;
                case "ItemDiscount": result = true; break;
                case "LocalItemDiscount": result = true; break;
                case "CustomerDiscountQID": result = true; break;
                case "CustomerDiscountPercentage": result = true; break;
                case "CustomerDiscount": result = true; break;
                case "LocalCustomerDiscount": result = true; break;
                case "PromotionDiscountQID": result = true; break;
                case "PromotionDiscountPercentage": result = true; break;
                case "PromotionDiscount": result = true; break;
                case "LocalPromotionDiscount": result = true; break;
                case "Discount": result = true; break;
                case "LocalDiscount": result = true; break;
                case "CouponQID": result = true; break;
                case "CouponValue": result = true; break;
                case "LocalCouponValue": result = true; break;
                case "VoucherQID": result = true; break;
                case "VoucherValue": result = true; break;
                case "LocalVoucherValue": result = true; break;
                case "PointQID": result = true; break;
                case "Rounding": result = true; break;
                case "LocalRounding": result = true; break;
                case "Total": result = true; break;
                case "LocalTotal": result = true; break;
                case "Description": result = true; break;
                case "OriginalRegisterQID": result = true; break;
                case "OriginalTransactionQID": result = true; break;
                case "Remainder": result = true; break;
                case "LocalRemainder": result = true; break;
                case "Fund": result = true; break;
                case "LocalFund": result = true; break;
                case "WarehouseQID": result = true; break;
                case "ForTesting": result = true; break;
                case "IsDeleted": result = true; break;
                case "IsParked": result = true; break;
                case "IsFinished": result = true; break;
                case "InShift": result = true; break;
                case "PrintCount": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "CashierQID_Name": result = true; break;
                case "PriceTierQID_Description": result = true; break;
                case "OriginalTransactionQID_Description": result = true; break;
                case "CustomerQID_Name": result = true; break;
                case "VoucherQID_Description": result = true; break;
                case "StoreQID_Name": result = true; break;
                case "ReasonQID_Description": result = true; break;
                case "PointQID_Description": result = true; break;
                case "CouponQID_Description": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "ManualDiscountQID_Description": result = true; break;
                case "CustomerDiscountQID_Description": result = true; break;
                case "PromotionDiscountQID_Description": result = true; break;
                case "TaxQID_Description": result = true; break;
                case "ReceiptQID_Name": result = true; break;
                case "RegisterQID_Name": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "RegisterQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptETA(string name)
        {
            bool result = false;
            switch (name)
            {
                case "issuer type": result = true; break;
                case "issuer id": result = true; break;
                case "issuer name": result = true; break;
                case "issuer branchId": result = true; break;
                case "issuer country": result = true; break;
                case "issuer governate": result = true; break;
                case "issuer regionCity": result = true; break;
                case "issuer street": result = true; break;
                case "issuer buildingNumber": result = true; break;
                case "issuer postalCode": result = true; break;
                case "receiver type": result = true; break;
                case "receiver id": result = true; break;
                case "receiver name": result = true; break;
                case "receiver branchId": result = true; break;
                case "receiver country": result = true; break;
                case "receiver governate": result = true; break;
                case "receiver regionCity": result = true; break;
                case "receiver street": result = true; break;
                case "receiver buildingNumber": result = true; break;
                case "receiver postalCode": result = true; break;
                case "documentType": result = true; break;
                case "documentTypeVersion": result = true; break;
                case "dateTimeIssued": result = true; break;
                case "taxpayerActivityCode": result = true; break;
                case "internalId": result = true; break;
                case "payment bankName": result = true; break;
                case "payment bankAddress": result = true; break;
                case "payment bankAccountNo": result = true; break;
                case "payment bankAccountIBAN": result = true; break;
                case "payment swiftCode": result = true; break;
                case "payment terms": result = true; break;
                case "delivery approach": result = true; break;
                case "delivery packaging": result = true; break;
                case "delivery dateValidity": result = true; break;
                case "delivery exportPort": result = true; break;
                case "delivery countryOfOrigin": result = true; break;
                case "delivery grossWeight": result = true; break;
                case "delivery netWeight": result = true; break;
                case "delivery terms": result = true; break;
                case "totalSalesAmount": result = true; break;
                case "totalDiscountAmount": result = true; break;
                case "netAmount": result = true; break;
                case "taxTotals taxType": result = true; break;
                case "taxTotals amount": result = true; break;
                case "purchaseOrderReference": result = true; break;
                case "purchaseOrderDescription": result = true; break;
                case "salesOrderReference": result = true; break;
                case "salesOrderDescription": result = true; break;
                case "proformaInvoiceNumber": result = true; break;
                case "extraDiscountAmount": result = true; break;
                case "totalItemsDiscountAmount": result = true; break;
                case "totalAmount": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptETALines(string name)
        {
            bool result = false;
            switch (name)
            {
                case "description": result = true; break;
                case "itemType": result = true; break;
                case "itemCode": result = true; break;
                case "unitType": result = true; break;
                case "quantity": result = true; break;
                case "internalCode": result = true; break;
                case "salesTotal": result = true; break;
                case "total": result = true; break;
                case "valueDifference": result = true; break;
                case "totalTaxableFees": result = true; break;
                case "netTotal": result = true; break;
                case "itemsDiscount": result = true; break;
                case "unitValue currencySold": result = true; break;
                case "unitValue amountEGP": result = true; break;
                case "unitValue amountSold": result = true; break;
                case "unitValue currencyExchangeRate": result = true; break;
                case "discount rate": result = true; break;
                case "discount amount": result = true; break;
                case "taxableItems taxType": result = true; break;
                case "taxableItems amount": result = true; break;
                case "taxableItems subType": result = true; break;
                case "taxableItems rate": result = true; break;
                case "iAccountQID": result = true; break;
                case "RegisterQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "iQID": result = true; break;
                case "SID": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptPOS_Submissions(string name)
        {
            bool result = false;
            switch (name)
            {
                case "RegisterQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "iSID": result = true; break;
                case "SubmitDate": result = true; break;
                case "DocumentQID": result = true; break;
                case "EtaUUID": result = true; break;
                case "EtaLongId": result = true; break;
                case "EtaInternalId": result = true; break;
                case "EtaErrorCode": result = true; break;
                case "EtaErrorMessage": result = true; break;
                case "EtaErrorTarget": result = true; break;
                case "EtaErrorDetails": result = true; break;
                case "IssuerQID": result = true; break;
                case "JSON": result = true; break;
                case "Content": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangiSID": result = true; break;
                case "iLangEtaUUID": result = true; break;
                case "iLangEtaLongId": result = true; break;
                case "iLangEtaInternalId": result = true; break;
                case "iLangEtaErrorCode": result = true; break;
                case "iLangEtaErrorMessage": result = true; break;
                case "iLangEtaErrorTarget": result = true; break;
                case "iLangEtaErrorDetails": result = true; break;
                case "iLangJSON": result = true; break;
                case "iLangContent": result = true; break;
                case "DocumentQID_Name": result = true; break;
                case "iLangDocumentQID_Name": result = true; break;
                case "IssuerQID_CompanyName": result = true; break;
                case "iLangIssuerQID_CompanyName": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
