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

namespace DMC_System.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for Cashiers
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Cashiers : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Cashiers()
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
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iAccountQID = null;
            if (Data[1].Length != 0)
                iAccountQID = new Guid(Data[1]);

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

            iCore.Pos.POS_Cashiers Cashiers = new iCore.Pos.POS_Cashiers(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Cashiers.GetOrigin(
                    iQID,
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
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iAccountQID = null;
            if (Data[1].Length != 0)
                iAccountQID = new Guid(Data[1]);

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

            iCore.Pos.POS_Cashiers Cashiers = new iCore.Pos.POS_Cashiers(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Cashiers.GetView(
                    iQID,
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
        public string POS_Cashiers_Sp_Qry(string[] Credential, string[] Data)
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
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[1].Length != 0)
                Top = Data[1];

            System.String Where = null;
            if (Data[2].Length != 0)
                Where = Data[2];


            System.String Keyword = null;
            if (Data[3].Length != 0)
                Keyword = Data[3];


            System.String Order = null;
            if (Data[4].Length != 0)
                Order = Data[4];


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

            iCore.Pos.POS_Cashiers Cashiers = new iCore.Pos.POS_Cashiers(Hallmark);


            #region Cashiers
            try
            {
                #region iPos_Cashiers_Sp_Qry  
                Cashiers.POS_Cashiers_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                     iQID,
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


            foreach (System.Data.DataRow dr in Cashiers.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Cashiers.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = Cashiers.POS_Cashiers_Fn_Count(null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            Cashiers.POS_Cashiers_Sp_Qry_Count
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
             iQID,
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

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPos_Cashiers_Sp_Ins(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.String Name = null;
            if (Data[2].Length != 0)
                Name = Data[2];

            System.String Nickname = null;
            if (Data[3].Length != 0)
                Nickname = Data[3];

            System.DateTime? Birthdate = null;
            if (Data[4] != null && Data[4].Length != 0)
                Birthdate = Convert.ToDateTime(Data[4]);


            System.Boolean? ShowPriceTier = null;
            if (Data[5].Length != 0)
                ShowPriceTier = Convert.ToBoolean(Data[5]);

            System.Boolean? ChangePriceTierID = null;
            if (Data[6].Length != 0)
                ChangePriceTierID = Convert.ToBoolean(Data[6]);


            System.Boolean? CreditCard = null;
            if (Data[7].Length != 0)
                CreditCard = Convert.ToBoolean(Data[7]);

            System.Boolean? Cheque = null;
            if (Data[8].Length != 0)
                Cheque = Convert.ToBoolean(Data[8]);

            System.Boolean? Coupon = null;
            if (Data[9].Length != 0)
                Coupon = Convert.ToBoolean(Data[9]);

            System.Boolean? Voucher = null;
            if (Data[10].Length != 0)
                Voucher = Convert.ToBoolean(Data[10]);

            System.Boolean? ParkReceipt = null;
            if (Data[11].Length != 0)
                ParkReceipt = Convert.ToBoolean(Data[11]);

            System.Boolean? PrintParkedReceipt = null;
            if (Data[12].Length != 0)
                PrintParkedReceipt = Convert.ToBoolean(Data[12]);

            System.Boolean? ManualDiscount = null;
            if (Data[13].Length != 0)
                ManualDiscount = Convert.ToBoolean(Data[13]);

            System.Decimal? MaxManualDiscount = null;
            if (Data[14].Length != 0)
                MaxManualDiscount = Convert.ToDecimal(Data[14]);

            System.Decimal? MinManualDiscount = null;
            if (Data[15].Length != 0)
                MinManualDiscount = Convert.ToDecimal(Data[15]);

            System.Boolean? ManualTotalDiscount = null;
            if (Data[16].Length != 0)
                ManualTotalDiscount = Convert.ToBoolean(Data[16]);

            System.Decimal? MaxManualTotalDiscount = null;
            if (Data[17].Length != 0)
                MaxManualTotalDiscount = Convert.ToDecimal(Data[17]);

            System.Decimal? MinManualTotalDiscount = null;
            if (Data[18].Length != 0)
                MinManualTotalDiscount = Convert.ToDecimal(Data[18]);


            System.Boolean? DefineCustomer = null;
            if (Data[19].Length != 0)
                DefineCustomer = Convert.ToBoolean(Data[19]);


            System.Boolean? Qty = null;
            if (Data[20].Length != 0)
                Qty = Convert.ToBoolean(Data[20]);

            System.Boolean? RePrintReceipt = null;
            if (Data[21].Length != 0)
                RePrintReceipt = Convert.ToBoolean(Data[21]);

            System.Boolean? DeleteReceipt = null;
            if (Data[22].Length != 0)
                DeleteReceipt = Convert.ToBoolean(Data[22]);

            System.Boolean? OpenDrawer = null;
            if (Data[23].Length != 0)
                OpenDrawer = Convert.ToBoolean(Data[23]);

            System.Boolean? ItemError = null;
            if (Data[24].Length != 0)
                ItemError = Convert.ToBoolean(Data[24]);


            System.Boolean? AvoidWarehouseBalance = null;
            if (Data[25].Length != 0)
                AvoidWarehouseBalance = Convert.ToBoolean(Data[25]);

            System.Boolean? ShowWarehouseBalance = null;
            if (Data[26].Length != 0)
                ShowWarehouseBalance = Convert.ToBoolean(Data[26]);

            System.Boolean? ItemAdvancedSearch = null;
            if (Data[27].Length != 0)
                ItemAdvancedSearch = Convert.ToBoolean(Data[27]);

            System.Boolean? SalePrivilege = null;
            if (Data[28].Length != 0)
                SalePrivilege = Convert.ToBoolean(Data[28]);

            System.Boolean? ReturnPrivilege = null;
            if (Data[29].Length != 0)
                ReturnPrivilege = Convert.ToBoolean(Data[29]);

            System.Boolean? ExchangePrivilege = null;
            if (Data[30].Length != 0)
                ExchangePrivilege = Convert.ToBoolean(Data[30]);

            System.String Username = null;
            if (Data[31].Length != 0)
                Username = Data[31];



            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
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

            iCore.Pos.POS_Cashiers Cashiers = new iCore.Pos.POS_Cashiers(Hallmark);

            try
            {
                #region iPos_Cashiers_Sp_Ins  
                Cashiers.POS_Cashiers_Sp_Ins(
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ref iQID,
                                                      iUID,
                                                    Name,
                                                    Nickname,
                                                    Birthdate,
                                                    ShowPriceTier,
                                                    ChangePriceTierID,
                                                    CreditCard,
                                                    Cheque,
                                                    Coupon,
                                                    Voucher,
                                                    ParkReceipt,
                                                    PrintParkedReceipt,
                                                    ManualDiscount,
                                                    MaxManualDiscount,
                                                    MinManualDiscount,
                                                    ManualTotalDiscount,
                                                    MaxManualTotalDiscount,
                                                    MinManualTotalDiscount,
                                                    Qty,
                                                    DefineCustomer,
                                                    RePrintReceipt,
                                                    DeleteReceipt,
                                                    OpenDrawer,
                                                    ItemError,
                                                    AvoidWarehouseBalance,
                                                    ShowWarehouseBalance,
                                                    ItemAdvancedSearch,
                                                    SalePrivilege,
                                                    ReturnPrivilege,
                                                    ExchangePrivilege,
                                                    Username,
                                                    iAccountQID,
                                                    iEntry,
                                                    iEntryTime,
                                                    iEntrySystem,
                                                    iEntryDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_POS_Att_Cashiers_Qry(iQID);
            result += "\n}";
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPos_Cashiers_Sp_Upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.String Name = null;
            if (Data[2].Length != 0)
                Name = Data[2];

            System.String Nickname = null;
            if (Data[3].Length != 0)
                Nickname = Data[3];

            System.DateTime? Birthdate = null;
            if (Data[4] != null && Data[4].Length != 0)
                Birthdate = Convert.ToDateTime(Data[4]);


            System.Boolean? ShowPriceTier = null;
            if (Data[5].Length != 0)
                ShowPriceTier = Convert.ToBoolean(Data[5]);

            System.Boolean? ChangePriceTierID = null;
            if (Data[6].Length != 0)
                ChangePriceTierID = Convert.ToBoolean(Data[6]);


            System.Boolean? CreditCard = null;
            if (Data[7].Length != 0)
                CreditCard = Convert.ToBoolean(Data[7]);

            System.Boolean? Cheque = null;
            if (Data[8].Length != 0)
                Cheque = Convert.ToBoolean(Data[8]);

            System.Boolean? Coupon = null;
            if (Data[9].Length != 0)
                Coupon = Convert.ToBoolean(Data[9]);

            System.Boolean? Voucher = null;
            if (Data[10].Length != 0)
                Voucher = Convert.ToBoolean(Data[10]);

            System.Boolean? ParkReceipt = null;
            if (Data[11].Length != 0)
                ParkReceipt = Convert.ToBoolean(Data[11]);

            System.Boolean? PrintParkedReceipt = null;
            if (Data[12].Length != 0)
                PrintParkedReceipt = Convert.ToBoolean(Data[12]);

            System.Boolean? ManualDiscount = null;
            if (Data[13].Length != 0)
                ManualDiscount = Convert.ToBoolean(Data[13]);

            System.Decimal? MaxManualDiscount = null;
            if (Data[14].Length != 0)
                MaxManualDiscount = Convert.ToDecimal(Data[14]);

            System.Decimal? MinManualDiscount = null;
            if (Data[15].Length != 0)
                MinManualDiscount = Convert.ToDecimal(Data[15]);

            System.Boolean? ManualTotalDiscount = null;
            if (Data[16].Length != 0)
                ManualTotalDiscount = Convert.ToBoolean(Data[16]);

            System.Decimal? MaxManualTotalDiscount = null;
            if (Data[17].Length != 0)
                MaxManualTotalDiscount = Convert.ToDecimal(Data[17]);

            System.Decimal? MinManualTotalDiscount = null;
            if (Data[18].Length != 0)
                MinManualTotalDiscount = Convert.ToDecimal(Data[18]);


            System.Boolean? DefineCustomer = null;
            if (Data[19].Length != 0)
                DefineCustomer = Convert.ToBoolean(Data[19]);


            System.Boolean? Qty = null;
            if (Data[20].Length != 0)
                Qty = Convert.ToBoolean(Data[20]);

            System.Boolean? RePrintReceipt = null;
            if (Data[21].Length != 0)
                RePrintReceipt = Convert.ToBoolean(Data[21]);

            System.Boolean? DeleteReceipt = null;
            if (Data[22].Length != 0)
                DeleteReceipt = Convert.ToBoolean(Data[22]);

            System.Boolean? OpenDrawer = null;
            if (Data[23].Length != 0)
                OpenDrawer = Convert.ToBoolean(Data[23]);

            System.Boolean? ItemError = null;
            if (Data[24].Length != 0)
                ItemError = Convert.ToBoolean(Data[24]);


            System.Boolean? AvoidWarehouseBalance = null;
            if (Data[25].Length != 0)
                AvoidWarehouseBalance = Convert.ToBoolean(Data[25]);

            System.Boolean? ShowWarehouseBalance = null;
            if (Data[26].Length != 0)
                ShowWarehouseBalance = Convert.ToBoolean(Data[26]);

            System.Boolean? ItemAdvancedSearch = null;
            if (Data[27].Length != 0)
                ItemAdvancedSearch = Convert.ToBoolean(Data[27]);

            System.Boolean? SalePrivilege = null;
            if (Data[28].Length != 0)
                SalePrivilege = Convert.ToBoolean(Data[28]);

            System.Boolean? ReturnPrivilege = null;
            if (Data[29].Length != 0)
                ReturnPrivilege = Convert.ToBoolean(Data[29]);

            System.Boolean? ExchangePrivilege = null;
            if (Data[30].Length != 0)
                ExchangePrivilege = Convert.ToBoolean(Data[30]);

            System.String Username = null;
            if (Data[31].Length != 0)
                Username = Data[31];



            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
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

            iCore.Pos.POS_Cashiers Cashiers = new iCore.Pos.POS_Cashiers(Hallmark);

            try
            {
                #region iPos_Cashiers_Sp_Upd  
                Cashiers.POS_Cashiers_Sp_Upd(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                     iQID,
                                                     iQID,
                                                    iUID,
                                                    Name,
                                                    Nickname,
                                                    Birthdate,
                                                    ShowPriceTier,
                                                    ChangePriceTierID,
                                                    CreditCard,
                                                    Cheque,
                                                    Coupon,
                                                    Voucher,
                                                    ParkReceipt,
                                                    PrintParkedReceipt,
                                                    ManualDiscount,
                                                    MaxManualDiscount,
                                                    MinManualDiscount,
                                                    ManualTotalDiscount,
                                                    MaxManualTotalDiscount,
                                                    MinManualTotalDiscount,
                                                    Qty,
                                                    DefineCustomer,
                                                    RePrintReceipt,
                                                    DeleteReceipt,
                                                    OpenDrawer,
                                                    ItemError,
                                                    AvoidWarehouseBalance,
                                                    ShowWarehouseBalance,
                                                    ItemAdvancedSearch,
                                                    SalePrivilege,
                                                    ReturnPrivilege,
                                                    ExchangePrivilege,
                                                    Username,
                                                    iAccountQID,
                                                    iEntry,
                                                    iEntryTime,
                                                    iEntrySystem,
                                                    iEntryDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";
            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPos_Cashiers_Sp_Del(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUser = UserName;
            System.Guid? iAccountQID = null;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;
            System.Int32? iReference = null;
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
            #endregion
            iAccountQID = (Guid)iAcc["iQID"];

            iCore.Pos.POS_Cashiers Cashiers = new iCore.Pos.POS_Cashiers(Hallmark);

            try
            {
                #region iPos_Cashiers_Sp_Del  
                Cashiers.POS_Cashiers_Sp_Del(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    iDeleteRelatedData,
                                                    iReference);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";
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
                case "StoreQID": result = true; break;
                case "Name": result = true; break;
                case "Nickname": result = true; break;
                case "Birthdate": result = true; break;
                case "ShowPriceTier": result = true; break;
                case "ChangePriceTierID": result = true; break;
                case "PriceTierQID": result = true; break;
                case "CreditCard": result = true; break;
                case "Cheque": result = true; break;
                case "Coupon": result = true; break;
                case "Voucher": result = true; break;
                case "ParkReceipt": result = true; break;
                case "PrintParkedReceipt": result = true; break;
                case "ManualDiscount": result = true; break;
                case "MaxManualDiscount": result = true; break;
                case "MinManualDiscount": result = true; break;
                case "ManualTotalDiscount": result = true; break;
                case "MaxManualTotalDiscount": result = true; break;
                case "MinManualTotalDiscount": result = true; break;
                case "Qty": result = true; break;
                case "RePrintReceipt": result = true; break;
                case "DeleteReceipt": result = true; break;
                case "OpenDrawer": result = true; break;
                case "ItemError": result = true; break;
                case "AvoidWarehouseBalance": result = true; break;
                case "ShowWarehouseBalance": result = true; break;
                case "ItemAdvancedSearch": result = true; break;
                case "SalePrivilege": result = true; break;
                case "ReturnPrivilege": result = true; break;
                case "ExchangePrivilege": result = true; break;
                case "DefineCustomer": result = true; break;
                case "Username": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "AccountantQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        string Get_POS_Att_Cashiers_Qry(System.Guid? iQID)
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

            iCore.Pos.POS_Cashiers Cashiers = new iCore.Pos.POS_Cashiers(Hallmark);


            try
            {
                Cashiers.POS_Cashiers_Sp_Qry(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                    iQID,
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


            foreach (System.Data.DataRow dr in Cashiers.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Cashiers.Columns)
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
