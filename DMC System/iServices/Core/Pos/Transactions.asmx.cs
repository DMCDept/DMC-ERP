using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Drawing;
using DMC_System.iServices.Core.Pos;
using System.Net;
using System.Reflection.Emit;
using System.Runtime.InteropServices.ComTypes;
using DMC_System.iServices.Core.Gld;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Diagnostics;
using System.Runtime.CompilerServices;
using System.Runtime.Remoting.Messaging;
using System.ServiceModel.Channels;

namespace DMC_System.iServices.Core.Pos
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
        public string GetOrigin(string[] Credential, string[] Data)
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
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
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
            if (Data[18].Length != 0)
                WarehouseQID = new Guid(Data[18]);

            System.Guid? iAccountQID = null;
            if (Data[19].Length != 0)
                iAccountQID = new Guid(Data[19]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Transactions Transactions = new iCore.Pos.POS_Transactions(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Transactions.GetOrigin(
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
                    iAccountQID);
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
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
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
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
            if (Data[18].Length != 0)
                WarehouseQID = new Guid(Data[18]);

            System.Guid? iAccountQID = null;
            if (Data[19].Length != 0)
                iAccountQID = new Guid(Data[19]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Transactions Transactions = new iCore.Pos.POS_Transactions(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Transactions.GetView(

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
                                                    iAccountQID
                             );
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Transactions_Sp_Qry(string[] Credential, string[] Data)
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
            if (Data[18].Length != 0)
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

            iCore.Pos.POS_Transactions Transactions = new iCore.Pos.POS_Transactions(Hallmark);


            #region Transactions
            try
            {
                #region iPos_Transactions_Sp_Qry  
                Transactions.POS_Transactions_Sp_Qry(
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


            //         JavaScriptSerializer Js = new JavaScriptSerializer();
            var Js = new System.Web.Script.Serialization.JavaScriptSerializer();

            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Transactions.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Transactions.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = Transactions.POS_Transactions_Fn_Count(null, null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            Transactions.POS_Transactions_Sp_Qry_Count
                                                    (ref iAffectedRowsNo,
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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";


            //result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            //result += ",\"TotalRecordsNo\":";
            //result += TotalRecordsNo.ToString();
            //result += ",\"RecordsNo\":";
            //result += RecordsNo.ToString();
            //result += ",\"ResultOfRecords\":";
            //result += ResultOfRecords.ToString();
            //result += ",\n\"iAccountName\":\"";
            //result += iAccountName.ToString() + "\"";
            //result += ",\n\"iData\":";
            //Js.MaxJsonLength = int.MaxValue; // السماح بأكبر حجم ممكن
            //result += Js.Serialize(rows);
            //result += "\n}";

            return result;
        }








        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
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

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "RegisterQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "iVID": result = true; break;
                case "DateTime": result = true; break;
                case "StoreQID_Name": result = true; break;
                case "RegisterQID_Name": result = true; break;
                case "ReceiptQID_Name": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "CashierQID_Name": result = true; break;
                case "Total": result = true; break;
                case "LocalItemTaxes": result = true; break;
                case "LocalItemTotal": result = true; break;
                case "DeliveryManQID_Name": result = true; break;
                case "Cheque": result = true; break;
                case "Coupon": result = true; break;
                case "Voucher": result = true; break;
                case "ParkReceipt": result = true; break;
                case "PrintParkedReceipt": result = true; break;
                case "iSID": result = true; break;
                case "MaxManualDiscount": result = true; break;
                case "MinManualDiscount": result = true; break;
                case "ManualTotalDiscount": result = true; break;
                case "MaxManualTotalDiscount": result = true; break;
                case "MinManualTotalDiscount": result = true; break;
                case "Rounding": result = true; break;
                case "DefineCustomer": result = true; break;
                case "AllowNegativeBalance": result = true; break;
                case "Qty": result = true; break;
                case "RePrintReceipt": result = true; break;
                case "DeleteReceipt": result = true; break;
                case "OpenDrawer": result = true; break;
                case "ItemError": result = true; break;
                case "StopZeroItemPrice": result = true; break;
                case "CheckWarehouseBalance": result = true; break;
                case "ShowWarehouseBalance": result = true; break;
                case "ItemAdvancedSearch": result = true; break;
                case "SalePrivilege": result = true; break;
                case "ReturnPrivilege": result = true; break;
                case "ExchangePrivilege": result = true; break;
                case "DefaultCustomerQID": result = true; break;
                case "Shift1StartTime": result = true; break;
                case "Shift1NumberOfHoures": result = true; break;
                case "Shift2StartTime": result = true; break;
                case "Shift2NumberOfHoures": result = true; break;
                case "DeviceQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "Inspected": result = true; break;
                case "AccountantQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "BoxType": result = true; break;
                case "الجهة الادارية العليا": result = true; break;
                case "الجهة المستلمة": result = true; break;
                case "كود الجهة المستلمة UPA": result = true; break;
                case "المستوى الاعلى": result = true; break;
                case "رقم إذن التسليم المسعر": result = true; break;
                case "تاريخ اذن التسليم المسعر": result = true; break;
                case "الحالة": result = true; break;
                case "قيمة اذن التسليم المسعر": result = true; break;
                case "حالة التحصيل": result = true; break;

                default: result = false; break;
            }
            return result;
        }

        string Get_POS_Att_Transactions_Qry(System.Guid? RegisterQID, System.Guid? TransactionQID, System.Guid? ReceiptQID, System.Guid? ReasonQID, System.Guid? StoreQID, System.Guid? CashierQID, System.Guid? CustomerQID, System.Guid? PriceTierQID, System.Guid? TaxQID, System.Guid? CurrencyQID, System.Guid? ManualDiscountQID, System.Guid? CustomerDiscountQID, System.Guid? PromotionDiscountQID, System.Guid? CouponQID, System.Guid? VoucherQID, System.Guid? PointQID, System.Guid? OriginalRegisterQID, System.Guid? OriginalTransactionQID, System.Guid? WarehouseQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Pos.POS_Transactions Transactions = new iCore.Pos.POS_Transactions(Hallmark);


            try
            {
                Transactions.POS_Transactions_Sp_Qry(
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
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Transactions.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Transactions.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }
    }
}
