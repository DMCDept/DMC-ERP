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
using Newtonsoft.Json;

namespace DMC_System.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for Transaction_Deliveries
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transaction_Deliveries : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transaction_Deliveries()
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

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? CashierQID = null;
            if (Data[3].Length != 0)
                CashierQID = new Guid(Data[3]);

            System.Guid? DeliveryManQID = null;
            if (Data[4].Length != 0)
                DeliveryManQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            if (Data[5].Length != 0)
                iAccountQID = new Guid(Data[5]);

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

            iCore.Pos.POS_Transaction_Deliveries Transaction_Deliveries = new iCore.Pos.POS_Transaction_Deliveries(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Transaction_Deliveries.GetOrigin(
                    RegisterQID,
                    TransactionQID,
                    SID,
                    CashierQID,
                    DeliveryManQID,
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

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? CashierQID = null;
            if (Data[3].Length != 0)
                CashierQID = new Guid(Data[3]);

            System.Guid? DeliveryManQID = null;
            if (Data[4].Length != 0)
                DeliveryManQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            if (Data[5].Length != 0)
                iAccountQID = new Guid(Data[5]);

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

            iCore.Pos.POS_Transaction_Deliveries Transaction_Deliveries = new iCore.Pos.POS_Transaction_Deliveries(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Transaction_Deliveries.GetView(
                    RegisterQID,
                    TransactionQID,
                    SID,
                    CashierQID,
                    DeliveryManQID,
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
        public string POS_Transaction_Deliveries_Sp_Qry(string[] Credential, string[] Data)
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


            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);


            System.Guid? CashierQID = null;
            if (Data[3].Length != 0)
                CashierQID = new Guid(Data[3]);

            System.Guid? DeliveryManQID = null;
            if (Data[4].Length != 0)
                DeliveryManQID = new Guid(Data[4]);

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

            iCore.Pos.POS_Transaction_Deliveries Transaction_Deliveries = new iCore.Pos.POS_Transaction_Deliveries(Hallmark);


            #region Transaction_Deliveries
            try
            {
                #region iPos_Transaction_Deliveries_Sp_Qry  
                Transaction_Deliveries.POS_Transaction_Deliveries_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    RegisterQID,
                                                    TransactionQID,
                                                    SID,
                                                    CashierQID,
                                                    DeliveryManQID,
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


            foreach (System.Data.DataRow dr in Transaction_Deliveries.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Transaction_Deliveries.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;


                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Date"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }

                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";



            result = JsonConvert.SerializeObject(new
            {
                iClass = "Success",
                iMessage = iMessageText,
                iData = rows
            });

            //result += ",\n\"iData\":";
            //result += Js.Serialize(rows);
            //result += JsonConvert.SerializeObject(rows);
            //result += "\n}";
            result = "{";
            result += "\"iClass\":\"Success\",";
            result += "\"iMessage\":\"" + iMessageText + "\",";
            result += "\"TotalRecordsNo\":" + rows.Count + ",";
            result += "\"iData\":" + Js.Serialize(rows);
            result += "}";



            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Transaction_Deliveries_Sp_Ins(string[] Credential, string[] Data)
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

            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);


            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? CashierQID = null;
            if (Data[3].Length != 0)
                CashierQID = new Guid(Data[3]);

            System.Guid? DeliveryManQID = null;
            if (Data[4].Length != 0)
                DeliveryManQID = new Guid(Data[4]);

            System.DateTime? DateTimes = null;
            if (Data[5] != null && Data[5].Length != 0)
                DateTimes = Convert.ToDateTime(Data[5]);

              DateTimes = DateTime.Now;


            System.String Notes = null;
            if (Data[6].Length != 0)
                Notes = Data[6];

            System.Boolean? Signed = null;
            if (Data[7].Length != 0)
                Signed = Convert.ToBoolean(Data[7]);

            System.String SignedBy = null;
            if (Data[8].Length != 0)
                SignedBy = Data[8];

            System.Boolean? Received = null;
            if (Data[9].Length != 0)
                Received = Convert.ToBoolean(Data[9]);

            System.String ReceivedBy = null;
            if (Data[10].Length != 0)
                ReceivedBy = Data[10];

            System.DateTime? ReceivedDate = null;
            if (Data[11] != null && Data[11].Length != 0)
                ReceivedDate = Convert.ToDateTime(Data[11]);

            System.String ReceivingNotes = null;
            if (Data[12].Length != 0)
                ReceivingNotes = Data[12];

            System.Boolean? Inspected = null;
            if (Data[13].Length != 0)
                Inspected = Convert.ToBoolean(Data[13]);

            System.String InspectedBy = null;
            if (Data[14].Length != 0)
                InspectedBy = Data[14];

            System.DateTime? InspectedDate = null;
            if (Data[15] != null && Data[15].Length != 0)
                InspectedDate = Convert.ToDateTime(Data[15]);

            System.String InspectionNotes = null;
            if (Data[16].Length != 0)
                InspectionNotes = Data[16];

            System.Boolean? IsFinished = null;
            if (Data[17].Length != 0)
                IsFinished = Convert.ToBoolean(Data[17]);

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

            iCore.Pos.POS_Transaction_Deliveries Transaction_Deliveries = new iCore.Pos.POS_Transaction_Deliveries(Hallmark);

            try
            {
                #region iPos_Transaction_Deliveries_Sp_Ins  
                Transaction_Deliveries.POS_Transaction_Deliveries_Sp_Ins(
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    RegisterQID,
                                                    TransactionQID,
                                                    SID,
                                                    CashierQID,
                                                    DeliveryManQID,
                                                    DateTimes,
                                                    Notes,
                                                    Signed,
                                                    SignedBy,
                                                    Received,
                                                    ReceivedBy,
                                                    ReceivedDate,
                                                    ReceivingNotes,
                                                    Inspected,
                                                    InspectedBy,
                                                    InspectedDate,
                                                    InspectionNotes,
                                                    IsFinished,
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
            result += Get_POS_Att_Transaction_Deliveries_Qry(RegisterQID, TransactionQID, SID, CashierQID, DeliveryManQID);
            result += "\n}";
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPos_Transaction_Deliveries_Sp_Upd(string[] Credential, string[] Data)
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
            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);


            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? CashierQID = null;
            if (Data[3].Length != 0)
                CashierQID = new Guid(Data[3]);

            System.Guid? DeliveryManQID = null;
            if (Data[4].Length != 0)
                DeliveryManQID = new Guid(Data[4]);

            System.DateTime? DateTimes = null;
            if (Data[5] != null && Data[5].Length != 0)
                DateTimes = Convert.ToDateTime(Data[5]);
            DateTimes = DateTime.Now;


            System.String Notes = null;
            if (Data[6].Length != 0)
                Notes = Data[6];

            System.Boolean? Signed = null;
            if (Data[7].Length != 0)
                Signed = Convert.ToBoolean(Data[7]);


            System.String SignedBy = null;
            if (Data[8].Length != 0)
                SignedBy = Data[8];

            System.Boolean? Received = null;
            if (Data[9].Length != 0)
                Received = Convert.ToBoolean(Data[9]);

            System.String ReceivedBy = null;
            if (Data[10].Length != 0)
                ReceivedBy = Data[10];

            System.DateTime? ReceivedDate = null;
            if (Data[11] != null && Data[11].Length != 0)
                ReceivedDate = Convert.ToDateTime(Data[11]);

            System.String ReceivingNotes = null;
            if (Data[12].Length != 0)
                ReceivingNotes = Data[12];

            System.Boolean? Inspected = null;
            if (Data[13].Length != 0)
                Inspected = Convert.ToBoolean(Data[13]);

            System.String InspectedBy = null;
            if (Data[14].Length != 0)
                InspectedBy = Data[14];

            System.DateTime? InspectedDate = null;
            if (Data[15] != null && Data[15].Length != 0)
                InspectedDate = Convert.ToDateTime(Data[15]);

            System.String InspectionNotes = null;
            if (Data[16].Length != 0)
                InspectionNotes = Data[16];

            System.Boolean? IsFinished = null;
            if (Data[17].Length != 0)
                IsFinished = Convert.ToBoolean(Data[17]);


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

            iCore.Pos.POS_Transaction_Deliveries Transaction_Deliveries = new iCore.Pos.POS_Transaction_Deliveries(Hallmark);

            try
            {
                #region iPos_Transaction_Deliveries_Sp_Upd  
                Transaction_Deliveries.POS_Transaction_Deliveries_Sp_Upd(

                                                          iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    RegisterQID,
                                                    RegisterQID,
                                                    TransactionQID,
                                                    TransactionQID,
                                                    SID,
                                                    SID,
                                                    CashierQID,
                                                    DeliveryManQID,
                                                    DateTimes,
                                                    Notes,
                                                    Signed,
                                                    SignedBy,
                                                    Received,
                                                    ReceivedBy,
                                                    ReceivedDate,
                                                    ReceivingNotes,
                                                    Inspected,
                                                    InspectedBy,
                                                    InspectedDate,
                                                    InspectionNotes,
                                                    IsFinished,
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
        public string POS_Transactions_SP_Inspected_Upd(string[] Credential, string[] Data)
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
            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);


            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Boolean? Inspected = null;
            if (Data[3].Length != 0)
                Inspected = Convert.ToBoolean(Data[3]);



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

            iCore.Pos.POS_Transaction_Deliveries Transaction_Deliveries = new iCore.Pos.POS_Transaction_Deliveries(Hallmark);

            try
            {
                #region iPos_Transaction_Deliveries_Sp_Upd  
                Transaction_Deliveries.POS_Transactions_SP_Inspected_Upd(
                                                    RegisterQID,
                                                    TransactionQID,
                                                    SID,
                                                    Inspected,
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

            string msg = "";

            if (!string.IsNullOrEmpty(iMessageText))
            {
                msg = iMessageText.Replace("\r", " ").Replace("\n", " ");
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + msg + "\"}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iPos_Transaction_Deliveries_Sp_Del(string[] Credential, string[] Data)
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

            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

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

            iCore.Pos.POS_Transaction_Deliveries Transaction_Deliveries = new iCore.Pos.POS_Transaction_Deliveries(Hallmark);

            try
            {
                #region iPos_Transaction_Deliveries_Sp_Del  
                Transaction_Deliveries.POS_Transaction_Deliveries_Sp_Del(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    RegisterQID,
                                                    TransactionQID,
                                                    SID,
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
                case "CustomerQID_Name": result = true; break;
                case "CashierQID_Name": result = true; break;
                case "iSID": result = true; break;
                case "RegisterQID": result = true; break;
                case "RegisterQID_Name": result = true; break;
                case "SalesmanName": result = true; break;
                case "TransactionQID": result = true; break;
                case "SID": result = true; break;
                case "CashierQID": result = true; break;
                case "DeliveryManQID": result = true; break;
                case "DeliveryManQID_Name": result = true; break;
                case "DateTime": result = true; break;
                case "Notes": result = true; break;
                case "Signed": result = true; break;
                case "SignedBy": result = true; break;
                case "Received": result = true; break;
                case "ReceivedBy": result = true; break;
                case "ReceivedDate": result = true; break;
                case "ReceivingNotes": result = true; break;
                case "Inspected": result = true; break;
                case "InspectedBy": result = true; break;
                case "InspectedDate": result = true; break;
                case "InspectionNotes": result = true; break;
                case "IsFinished": result = true; break;
                case "Status": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;

                default: result = false; break;
            }
            return result;
        }

        string Get_POS_Att_Transaction_Deliveries_Qry(System.Guid? RegisterQID, System.Guid? TransactionQID, System.Int32? SID, System.Guid? CashierQID, System.Guid? DeliveryManQID)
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

            iCore.Pos.POS_Transaction_Deliveries Transaction_Deliveries = new iCore.Pos.POS_Transaction_Deliveries(Hallmark);


            try
            {
                Transaction_Deliveries.POS_Transaction_Deliveries_Sp_Qry(
                                      ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    RegisterQID,
                                                    TransactionQID,
                                                    SID,
                                                    CashierQID,
                                                    DeliveryManQID,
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


            foreach (System.Data.DataRow dr in Transaction_Deliveries.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Transaction_Deliveries.Columns)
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
