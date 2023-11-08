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
using Semi_ERP.iServices.Core.Pos;
using System.Net;
using System.Reflection.Emit;
using System.Runtime.InteropServices.ComTypes;
using Semi_ERP.iServices.Core.Gld;
using System.Runtime.InteropServices;

namespace Semi_ERP.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for Registers
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Registers : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = Semi_ERP.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Registers()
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

            System.Guid? StoreQID = null;
            if (Data[1].Length != 0)
                StoreQID = new Guid(Data[1]);


            System.Guid? PriceTierQID = null;
            if (Data[2].Length != 0)
                PriceTierQID = new Guid(Data[2]);


            System.Guid? DefaultCustomerQID = null;
            if (Data[3].Length != 0)
                DefaultCustomerQID = new Guid(Data[3]);

            System.Guid? DeviceQID = null;
            if (Data[4].Length != 0)
                DeviceQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
            if (Data[6].Length != 0)
                iAccountQID = new Guid(Data[6]);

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

            iCore.Pos.iPos_Registers Registers = new iCore.Pos.iPos_Registers(Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Registers.GetOrigin(
                    iQID,
                    StoreQID,
                    PriceTierQID,
                    DefaultCustomerQID,
                    DeviceQID,
                    CurrencyQID,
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

            System.Guid? StoreQID = null;
            if (Data[1].Length != 0)
                StoreQID = new Guid(Data[1]);


            System.Guid? PriceTierQID = null;
            if (Data[2].Length != 0)
                PriceTierQID = new Guid(Data[2]);


            System.Guid? DefaultCustomerQID = null;
            if (Data[3].Length != 0)
                DefaultCustomerQID = new Guid(Data[3]);

            System.Guid? DeviceQID = null;
            if (Data[4].Length != 0)
                DeviceQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
            if (Data[6].Length != 0)
                iAccountQID = new Guid(Data[6]);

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

            iCore.Pos.iPos_Registers Registers = new iCore.Pos.iPos_Registers(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Registers.GetView(
                    iQID,
                    StoreQID,
                    PriceTierQID,
                    DefaultCustomerQID,
                    DeviceQID,
                    CurrencyQID,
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
        public string POS_Registers_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? StoreQID = null;
            if (Data[1].Length != 0)
                StoreQID = new Guid(Data[1]);


            System.Guid? PriceTierQID = null;
            if (Data[2].Length != 0)
                PriceTierQID = new Guid(Data[2]);


            System.Guid? DefaultCustomerQID = null;
            if (Data[3].Length != 0)
                DefaultCustomerQID = new Guid(Data[3]);

            System.Guid? DeviceQID = null;
            if (Data[4].Length != 0)
                DeviceQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[6].Length != 0)
                Top = Data[6];

            System.String Where = null;
            if (Data[7].Length != 0)
                Where = Data[7];


            System.String Keyword = null;
            if (Data[8].Length != 0)
                Keyword = Data[8];


            System.String Order = null;
            if (Data[9].Length != 0)
                Order = Data[9];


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

            iCore.Pos.iPos_Registers Registers = new iCore.Pos.iPos_Registers(Hallmark);


            #region Registers
            try
            {
                #region iPos_Registers_Sp_Qry  
                Registers.POS_Registers_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                     iQID,
                                                    StoreQID,
                                                    PriceTierQID,
                                                    DefaultCustomerQID,
                                                    DeviceQID,
                                                    CurrencyQID,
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


            foreach (System.Data.DataRow dr in Registers.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Registers.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = Registers.POS_Registers_Fn_Count(null);
            int? RecordsNo = iAffectedRowsNo;
            var iAccountName = iAcc["Name"];
            #endregion

            #region RecordsNo
            int? ResultOfRecords = 0;
            Registers.POS_Registers_Sp_Qry_Count
            (ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
             iQID,
            StoreQID,
            PriceTierQID,
            DefaultCustomerQID,
            DeviceQID,
            CurrencyQID,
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
        public string iPos_Registers_Sp_Ins(string[] Credential, string[] Data)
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

            System.Guid? StoreQID = null;
            if (Data[2].Length != 0)
                StoreQID = new Guid(Data[2]);

            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Data[3];

            System.String TelExtension = null;
            if (Data[4].Length != 0)
                TelExtension = Data[4];

            System.String EMail1 = null;
            if (Data[5].Length != 0)
                EMail1 = Data[5];

            System.String EMail2 = null;
            if (Data[6].Length != 0)
                EMail2 = Data[6];

            System.Boolean? InTestingMode = null;
            if (Data[7].Length != 0)
                InTestingMode = Convert.ToBoolean(Data[7]);
            
            System.Boolean? AutoPay = null;
            if (Data[8].Length != 0)
                AutoPay = Convert.ToBoolean(Data[8]);
            
            System.Boolean? KeepTaxes = null;
            if (Data[9].Length != 0)
                KeepTaxes = Convert.ToBoolean(Data[9]);
            
            System.Boolean? ShowPriceTier = null;
            if (Data[10].Length != 0)
                ShowPriceTier = Convert.ToBoolean(Data[10]);
            
            System.Boolean? ChangePriceTierID = null;
            if (Data[11].Length != 0)
                ChangePriceTierID = Convert.ToBoolean(Data[11]);

            System.Guid? PriceTierQID = null;
            if (Data[12].Length != 0)
                PriceTierQID = new Guid(Data[12]);

            System.Boolean? CreditCard = null;
            if (Data[13].Length != 0)
                CreditCard = Convert.ToBoolean(Data[13]);
            
            System.Boolean? Cheque = null;
            if (Data[14].Length != 0)
                Cheque = Convert.ToBoolean(Data[14]);
            
            System.Boolean? Coupon = null;
            if (Data[15].Length != 0)
                Coupon = Convert.ToBoolean(Data[15]);
            
            System.Boolean? Voucher = null;
            if (Data[16].Length != 0)
                Voucher = Convert.ToBoolean(Data[16]);
            
            System.Boolean? ParkReceipt = null;
            if (Data[17].Length != 0)
                ParkReceipt = Convert.ToBoolean(Data[17]);
            
            System.Boolean? PrintParkedReceipt = null;
            if (Data[18].Length != 0)
                PrintParkedReceipt = Convert.ToBoolean(Data[18]);
            
            System.Boolean? ManualDiscount = null;
            if (Data[19].Length != 0)
                ManualDiscount = Convert.ToBoolean(Data[19]);

            System.Decimal? MaxManualDiscount = null;
            if (Data[20].Length != 0)
                MaxManualDiscount = Convert.ToDecimal(Data[20]);

            System.Decimal? MinManualDiscount = null;
            if (Data[21].Length != 0)
                MinManualDiscount = Convert.ToDecimal(Data[21]);

            System.Boolean? ManualTotalDiscount = null;
            if (Data[22].Length != 0)
                ManualTotalDiscount = Convert.ToBoolean(Data[22]);

            System.Decimal? MaxManualTotalDiscount = null;
            if (Data[23].Length != 0)
                MaxManualTotalDiscount = Convert.ToDecimal(Data[23]);

            System.Decimal? MinManualTotalDiscount = null;
            if (Data[24].Length != 0)
                MinManualTotalDiscount = Convert.ToDecimal(Data[24]);

            System.Decimal? Rounding = null;
            if (Data[25].Length != 0)
                Rounding = Convert.ToDecimal(Data[25]);

            System.Boolean? DefineCustomer = null;
            if (Data[26].Length != 0)
                DefineCustomer = Convert.ToBoolean(Data[26]);
            
            System.Boolean? AllowNegativeBalance = null;
            if (Data[27].Length != 0)
                AllowNegativeBalance = Convert.ToBoolean(Data[27]);
            
            System.Boolean? Qty = null;
            if (Data[28].Length != 0)
                Qty = Convert.ToBoolean(Data[28]);
            
            System.Boolean? RePrintReceipt = null;
            if (Data[29].Length != 0)
                RePrintReceipt = Convert.ToBoolean(Data[29]);
            
            System.Boolean? DeleteReceipt = null;
            if (Data[30].Length != 0)
                DeleteReceipt = Convert.ToBoolean(Data[30]);
            
            System.Boolean? OpenDrawer = null;
            if (Data[31].Length != 0)
                OpenDrawer = Convert.ToBoolean(Data[31]);
            
            System.Boolean? ItemError = null;
            if (Data[32].Length != 0)
                ItemError = Convert.ToBoolean(Data[32]);
            
            System.Boolean? StopZeroItemPrice = null;
            if (Data[33].Length != 0)
                StopZeroItemPrice = Convert.ToBoolean(Data[33]);
            
            System.Boolean? CheckWarehouseBalance = null;
            if (Data[34].Length != 0)
                CheckWarehouseBalance = Convert.ToBoolean(Data[34]);
            
            System.Boolean? ShowWarehouseBalance = null;
            if (Data[35].Length != 0)
                ShowWarehouseBalance = Convert.ToBoolean(Data[35]);
            
            System.Boolean? ItemAdvancedSearch = null;
            if (Data[36].Length != 0)
                ItemAdvancedSearch = Convert.ToBoolean(Data[36]);
            
            System.Boolean? SalePrivilege = null;
            if (Data[37].Length != 0)
                SalePrivilege = Convert.ToBoolean(Data[37]);
            
            System.Boolean? ReturnPrivilege = null;
            if (Data[38].Length != 0)
                ReturnPrivilege = Convert.ToBoolean(Data[38]);
            
            System.Boolean? ExchangePrivilege = null;
            if (Data[39].Length != 0)
                ExchangePrivilege = Convert.ToBoolean(Data[39]);

            System.Guid? DefaultCustomerQID = null;
            if (Data[40].Length != 0)
                DefaultCustomerQID = new Guid(Data[40]);

            System.TimeSpan? Shift1StartTime = null;
            if (Data[41].Length != 0)
                Shift1StartTime = TimeSpan.Parse(Data[41]);

            System.Byte? Shift1NumberOfHoures = null;
            if (Data[42].Length != 0)
                Shift1NumberOfHoures = Convert.ToByte(Data[42]);

            System.TimeSpan? Shift2StartTime = null;
            if (Data[43].Length != 0)
                Shift2StartTime = TimeSpan.Parse(Data[43]);

            System.Byte? Shift2NumberOfHoures = null;
            if (Data[44].Length != 0)
                Shift2NumberOfHoures = Convert.ToByte(Data[44]);


            System.Guid? DeviceQID = null;
            if (Data[45].Length != 0)
                DeviceQID = new Guid(Data[45]);
            
            System.Guid? CurrencyQID = null;
            if (Data[46].Length != 0)
                CurrencyQID = new Guid(Data[46]);
           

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

            iCore.Pos.iPos_Registers Registers = new iCore.Pos.iPos_Registers(Hallmark);

           try
            {
                #region iPos_Registers_Sp_Ins  
                Registers.POS_Registers_Sp_Ins(
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ref iQID,
                                                    iUID,
                                                    StoreQID,
                                                    Name,
                                                    TelExtension,
                                                    EMail1,
                                                    EMail2,
                                                    InTestingMode,
                                                    AutoPay,
                                                    KeepTaxes,
                                                    ShowPriceTier,
                                                    ChangePriceTierID,
                                                    PriceTierQID,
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
                                                    Rounding,
                                                    DefineCustomer,
                                                    AllowNegativeBalance,
                                                    Qty,
                                                    RePrintReceipt,
                                                    DeleteReceipt,
                                                    OpenDrawer,
                                                    ItemError,
                                                    StopZeroItemPrice,
                                                    CheckWarehouseBalance,
                                                    ShowWarehouseBalance,
                                                    ItemAdvancedSearch,
                                                    SalePrivilege,
                                                    ReturnPrivilege,
                                                    ExchangePrivilege,
                                                    DefaultCustomerQID,
                                                    Shift1StartTime,
                                                    Shift1NumberOfHoures,
                                                    Shift2StartTime,
                                                    Shift2NumberOfHoures,
                                                    DeviceQID,
                                                    CurrencyQID,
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
            result += Get_POS_Att_Registers_Qry( iQID, StoreQID,  PriceTierQID,  DefaultCustomerQID, DeviceQID,  CurrencyQID);
            result += "\n}";
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPos_Registers_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? StoreQID = null;
            if (Data[2].Length != 0)
                StoreQID = new Guid(Data[2]);

            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Data[3];

            System.String TelExtension = null;
            if (Data[4].Length != 0)
                TelExtension = Data[4];

            System.String EMail1 = null;
            if (Data[5].Length != 0)
                EMail1 = Data[5];

            System.String EMail2 = null;
            if (Data[6].Length != 0)
                EMail2 = Data[6];

            System.Boolean? InTestingMode = null;
            if (Data[7].Length != 0)
                InTestingMode = Convert.ToBoolean(Data[7]);

            System.Boolean? AutoPay = null;
            if (Data[8].Length != 0)
                AutoPay = Convert.ToBoolean(Data[8]);

            System.Boolean? KeepTaxes = null;
            if (Data[9].Length != 0)
                KeepTaxes = Convert.ToBoolean(Data[9]);

            System.Boolean? ShowPriceTier = null;
            if (Data[10].Length != 0)
                ShowPriceTier = Convert.ToBoolean(Data[10]);

            System.Boolean? ChangePriceTierID = null;
            if (Data[11].Length != 0)
                ChangePriceTierID = Convert.ToBoolean(Data[11]);

            System.Guid? PriceTierQID = null;
            if (Data[12].Length != 0)
                PriceTierQID = new Guid(Data[12]);

            System.Boolean? CreditCard = null;
            if (Data[13].Length != 0)
                CreditCard = Convert.ToBoolean(Data[13]);

            System.Boolean? Cheque = null;
            if (Data[14].Length != 0)
                Cheque = Convert.ToBoolean(Data[14]);

            System.Boolean? Coupon = null;
            if (Data[15].Length != 0)
                Coupon = Convert.ToBoolean(Data[15]);

            System.Boolean? Voucher = null;
            if (Data[16].Length != 0)
                Voucher = Convert.ToBoolean(Data[16]);

            System.Boolean? ParkReceipt = null;
            if (Data[17].Length != 0)
                ParkReceipt = Convert.ToBoolean(Data[17]);

            System.Boolean? PrintParkedReceipt = null;
            if (Data[18].Length != 0)
                PrintParkedReceipt = Convert.ToBoolean(Data[18]);

            System.Boolean? ManualDiscount = null;
            if (Data[19].Length != 0)
                ManualDiscount = Convert.ToBoolean(Data[19]);

            System.Decimal? MaxManualDiscount = null;
            if (Data[20].Length != 0)
                MaxManualDiscount = Convert.ToDecimal(Data[20]);

            System.Decimal? MinManualDiscount = null;
            if (Data[21].Length != 0)
                MinManualDiscount = Convert.ToDecimal(Data[21]);

            System.Boolean? ManualTotalDiscount = null;
            if (Data[22].Length != 0)
                ManualTotalDiscount = Convert.ToBoolean(Data[22]);

            System.Decimal? MaxManualTotalDiscount = null;
            if (Data[23].Length != 0)
                MaxManualTotalDiscount = Convert.ToDecimal(Data[23]);

            System.Decimal? MinManualTotalDiscount = null;
            if (Data[24].Length != 0)
                MinManualTotalDiscount = Convert.ToDecimal(Data[24]);

            System.Decimal? Rounding = null;
            if (Data[25].Length != 0)
                Rounding = Convert.ToDecimal(Data[25]);

            System.Boolean? DefineCustomer = null;
            if (Data[26].Length != 0)
                DefineCustomer = Convert.ToBoolean(Data[26]);

            System.Boolean? AllowNegativeBalance = null;
            if (Data[27].Length != 0)
                AllowNegativeBalance = Convert.ToBoolean(Data[27]);

            System.Boolean? Qty = null;
            if (Data[28].Length != 0)
                Qty = Convert.ToBoolean(Data[28]);

            System.Boolean? RePrintReceipt = null;
            if (Data[29].Length != 0)
                RePrintReceipt = Convert.ToBoolean(Data[29]);

            System.Boolean? DeleteReceipt = null;
            if (Data[30].Length != 0)
                DeleteReceipt = Convert.ToBoolean(Data[30]);

            System.Boolean? OpenDrawer = null;
            if (Data[31].Length != 0)
                OpenDrawer = Convert.ToBoolean(Data[31]);

            System.Boolean? ItemError = null;
            if (Data[32].Length != 0)
                ItemError = Convert.ToBoolean(Data[32]);

            System.Boolean? StopZeroItemPrice = null;
            if (Data[33].Length != 0)
                StopZeroItemPrice = Convert.ToBoolean(Data[33]);

            System.Boolean? CheckWarehouseBalance = null;
            if (Data[34].Length != 0)
                CheckWarehouseBalance = Convert.ToBoolean(Data[34]);

            System.Boolean? ShowWarehouseBalance = null;
            if (Data[35].Length != 0)
                ShowWarehouseBalance = Convert.ToBoolean(Data[35]);

            System.Boolean? ItemAdvancedSearch = null;
            if (Data[36].Length != 0)
                ItemAdvancedSearch = Convert.ToBoolean(Data[36]);

            System.Boolean? SalePrivilege = null;
            if (Data[37].Length != 0)
                SalePrivilege = Convert.ToBoolean(Data[37]);

            System.Boolean? ReturnPrivilege = null;
            if (Data[38].Length != 0)
                ReturnPrivilege = Convert.ToBoolean(Data[38]);

            System.Boolean? ExchangePrivilege = null;
            if (Data[39].Length != 0)
                ExchangePrivilege = Convert.ToBoolean(Data[39]);

            System.Guid? DefaultCustomerQID = null;
            if (Data[40].Length != 0)
                DefaultCustomerQID = new Guid(Data[40]);

            System.TimeSpan? Shift1StartTime = null;
            if (Data[41].Length != 0)
                Shift1StartTime = TimeSpan.Parse(Data[41]);

            System.Byte? Shift1NumberOfHoures = null;
            if (Data[42].Length != 0)
                Shift1NumberOfHoures = Convert.ToByte(Data[42]);

            System.TimeSpan? Shift2StartTime = null;
            if (Data[43].Length != 0)
                Shift2StartTime = TimeSpan.Parse(Data[43]);

            System.Byte? Shift2NumberOfHoures = null;
            if (Data[44].Length != 0)
                Shift2NumberOfHoures = Convert.ToByte(Data[44]);


            System.Guid? DeviceQID = null;
            if (Data[45].Length != 0)
                DeviceQID = new Guid(Data[45]);

            System.Guid? CurrencyQID = null;
            if (Data[46].Length != 0)
                CurrencyQID = new Guid(Data[46]);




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

            iCore.Pos.iPos_Registers Registers = new iCore.Pos.iPos_Registers(Hallmark);

            try
            {
                #region iPos_Registers_Sp_Upd  
                Registers.POS_Registers_Sp_Upd(

                                                          iSession,
                                                    iLang,
                                                    ref iProcess,
                                                     iQID,
                                                     iQID,
                                                    iUID,
                                                    StoreQID,
                                                    Name,
                                                    TelExtension,
                                                    EMail1,
                                                    EMail2,
                                                    InTestingMode,
                                                    AutoPay,
                                                    KeepTaxes,
                                                    ShowPriceTier,
                                                    ChangePriceTierID,
                                                    PriceTierQID,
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
                                                    Rounding,
                                                    DefineCustomer,
                                                    AllowNegativeBalance,
                                                    Qty,
                                                    RePrintReceipt,
                                                    DeleteReceipt,
                                                    OpenDrawer,
                                                    ItemError,
                                                    StopZeroItemPrice,
                                                    CheckWarehouseBalance,
                                                    ShowWarehouseBalance,
                                                    ItemAdvancedSearch,
                                                    SalePrivilege,
                                                    ReturnPrivilege,
                                                    ExchangePrivilege,
                                                    DefaultCustomerQID,
                                                    Shift1StartTime,
                                                    Shift1NumberOfHoures,
                                                    Shift2StartTime,
                                                    Shift2NumberOfHoures,
                                                    DeviceQID,
                                                    CurrencyQID,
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
        public string iPos_Registers_Sp_Del(string[] Credential, string[] Data)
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

            iCore.Pos.iPos_Registers Registers = new iCore.Pos.iPos_Registers(Hallmark);

            try
            {
                #region iPos_Registers_Sp_Del  
                Registers.POS_Registers_Sp_Del(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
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
                case "TelExtension": result = true; break;
                case "EMail1": result = true; break;
                case "EMail2": result = true; break;
                case "InTestingMode": result = true; break;
                case "AutoPay": result = true; break;
                case "KeepTaxes": result = true; break;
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
                case "AccountantQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        string Get_POS_Att_Registers_Qry(System.Guid? iQID, System.Guid? StoreQID, System.Guid? PriceTierQID, System.Guid? DefaultCustomerQID, System.Guid? DeviceQID, System.Guid? CurrencyQID)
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

            iCore.Pos.iPos_Registers Registers = new iCore.Pos.iPos_Registers(Hallmark);


            try
            {
                Registers.POS_Registers_Sp_Qry(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                    iQID,
                                    StoreQID,
                                    PriceTierQID,
                                    DefaultCustomerQID,
                                    DeviceQID,
                                    CurrencyQID,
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


            foreach (System.Data.DataRow dr in Registers.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Registers.Columns)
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
