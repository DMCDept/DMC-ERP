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
using DMC_System.iServices.Core.Wrm;

namespace DMC_System.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for Collector_Customers
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class Collector_Customers : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Collector_Customers()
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
            System.Guid? CollectorQID = null;
            if (Data[0].Length != 0)
                CollectorQID = new Guid(Data[0]);

            System.Guid? CustomerQID = null;
            if (Data[1].Length != 0)
                CustomerQID = new Guid(Data[1]);


            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);          

            System.Guid? iAccountQID = null;
            if (Data[3].Length != 0)
                iAccountQID = new Guid(Data[3]);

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

            iCore.Pos.POS_Collector_Customers Collector_Customers = new iCore.Pos.POS_Collector_Customers(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Collector_Customers.GetOrigin(
                   CollectorQID,
                   CustomerQID,
                   SID,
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
            System.Guid? CollectorQID = null;
            if (Data[0].Length != 0)
                CollectorQID = new Guid(Data[0]);

            System.Guid? CustomerQID = null;
            if (Data[1].Length != 0)
                CustomerQID = new Guid(Data[1]);


            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? iAccountQID = null;
            if (Data[3].Length != 0)
                iAccountQID = new Guid(Data[3]);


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

            iCore.Pos.POS_Collector_Customers Collector_Customers = new iCore.Pos.POS_Collector_Customers(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Collector_Customers.GetView(
                   CollectorQID,
                   CustomerQID,
                   SID,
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
        public string POS_Collector_Customers_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? CollectorQID = null;
            if (Data[0].Length != 0)
                CollectorQID = new Guid(Data[0]);

            System.Guid? CustomerQID = null;
            if (Data[1].Length != 0)
                CustomerQID = new Guid(Data[1]);


            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[3].Length != 0)
                Top = Data[3];

            System.String Where = null;
            if (Data[4].Length != 0)
                Where = Data[4];


            System.String Keyword = null;
            if (Data[5].Length != 0)
                Keyword = Data[5];


            System.String Order = null;
            if (Data[6].Length != 0)
                Order = Data[6];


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

            iCore.Pos.POS_Collector_Customers collectorCustomers = new iCore.Pos.POS_Collector_Customers(Hallmark);


            #region Collector_Customers
            try
            {
                #region POS_Collector_Customers_Sp_Qry  
                collectorCustomers.POS_Collector_Customers_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                  CollectorQID,
                                                  CustomerQID,
                                                  SID, 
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;



            foreach (System.Data.DataRow dr in collectorCustomers.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in collectorCustomers.Columns)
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
                    else if (dc.ColumnName.Contains("Start") || dc.ColumnName.Contains("End"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);

                    }
                    else
                        datastring = data.ToString();

                    row.Add(dc.ColumnName, datastring);
                    //row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }
                    rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Balances_Local_Fn_Count  
                TotalRecordsNo = collectorCustomers.POS_Collector_Customers_Fn_Count(null, null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            #endregion

            #region RecordsNo
            int? RecordsNo = iAffectedRowsNo;
            #endregion
            //var iAccountName = iAcc["Name"];

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try {
                collectorCustomers.POS_Collector_Customers_Sp_Qry_Count
                    (ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    CollectorQID,
                    CustomerQID,
                    SID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Where,
                    Keyword,
                    ref ResultOfRecords);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Collector_Customers_Sp_Ins(string[] Credential, string[] Data)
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

            System.Guid? CollectorQID = null;
            if (Data[0].Length != 0)
                CollectorQID = new Guid(Data[0]);

            System.Guid? CustomerQID = null;
            if (Data[1].Length != 0)
                CustomerQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.DateTime? Start = null;
            //if (Data[3] != null && Data[3].Length != 0)
            //    Start = Convert.ToDateTime(Data[3]);        
            if (Data[3].Length != 0)
            {
                string[] date = Data[3].Split('/');
                try
                {
                    int d = Convert.ToInt32(date[2]);
                    int m = Convert.ToInt32(date[1]);
                    //string year = "20" + date[2];
                    //int y = Convert.ToInt32(year);
                    int y = Convert.ToInt32(date[0]);
                    Start = new DateTime(y, m, d);
                }
                catch (Exception e) { return e.Message; }
            }

            System.DateTime? End = null;
            if (Data[4].Length != 0)
            {
                //string[] date = rowData[6].Split('/');
                string[] date = Data[4].Split('/');
                try
                {
                    int d = Convert.ToInt32(date[2]);
                    int m = Convert.ToInt32(date[1]);
                    //string year = "20" + date[2];
                    //int y = Convert.ToInt32(year);
                    int y = Convert.ToInt32(date[0]);
                    End = new DateTime(y, m, d);
                }
                catch (Exception e) { return e.Message; }
            }
            
            //if (Data[4] != null && Data[4].Length != 0)
            //    End = Convert.ToDateTime(Data[4]);

            System.Boolean? IsActive = null;
            if (Data[5].Length != 0)
                IsActive = Convert.ToBoolean(Data[5]);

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

            iCore.Pos.POS_Collector_Customers Collector_Customers = new iCore.Pos.POS_Collector_Customers(Hallmark);

            try
            {
                #region POS_Collector_Customers_Sp_Ins  
                Collector_Customers.POS_Collector_Customers_Sp_Ins(
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                     CollectorQID,
                                                    CustomerQID,
                                                    SID,
                                                    Start,
                                                    End,
                                                    IsActive,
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
            result += Get_POS_Att_Collector_Customers_Qry(CollectorQID,CustomerQID,SID);
            result += "\n}";
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Collector_Customers_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? CollectorQID = null;
            if (Data[0].Length != 0)
                CollectorQID = new Guid(Data[0]);

            System.Guid? CustomerQID = null;
            if (Data[1].Length != 0)
                CustomerQID = new Guid(Data[1]);


            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.DateTime? Start = null;
            //if (Data[3] != null && Data[3].Length != 0)
            //    Start = Convert.ToDateTime(Data[3]);        
            if (Data[3].Length != 0)
            {
                string[] date = Data[3].Split('/');
                try
                {
                    int d = Convert.ToInt32(date[2]);
                    int m = Convert.ToInt32(date[1]);
                    //string year = "20" + date[2];
                    //int y = Convert.ToInt32(year);
                    int y = Convert.ToInt32(date[0]);
                    Start = new DateTime(y, m, d);
                }
                catch (Exception e) { return e.Message; }
            }

            System.DateTime? End = null;
            if (Data[4].Length != 0)
            {
                //string[] date = rowData[6].Split('/');
                string[] date = Data[4].Split('/');
                try
                {
                    int d = Convert.ToInt32(date[2]);
                    int m = Convert.ToInt32(date[1]);
                    //string year = "20" + date[2];
                    //int y = Convert.ToInt32(year);
                    int y = Convert.ToInt32(date[0]);
                    End = new DateTime(y, m, d);
                }
                catch (Exception e) { return e.Message; }
            }

            //if (Data[4] != null && Data[4].Length != 0)
            //    End = Convert.ToDateTime(Data[4]);

            System.Boolean? IsActive = null;
            if (Data[5].Length != 0)
                IsActive = Convert.ToBoolean(Data[5]);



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

            iCore.Pos.POS_Collector_Customers Collector_Customers = new iCore.Pos.POS_Collector_Customers(Hallmark);

            try
            {
                #region POS_Collector_Customers_Sp_Upd  
                Collector_Customers.POS_Collector_Customers_Sp_Upd(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    CollectorQID,
                                                    CollectorQID,
                                                    CustomerQID,
                                                    CustomerQID,
                                                    SID,
                                                    SID,
                                                    Start,
                                                    End,
                                                    IsActive,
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
        public string POS_Collector_Customers_Sp_Del(string[] Credential, string[] Data)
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

            System.Guid? CollectorQID = null;
            if (Data[0].Length != 0)
                CollectorQID = new Guid(Data[0]);

            System.Guid? CustomerQID = null;
            if (Data[1].Length != 0)
                CustomerQID = new Guid(Data[1]);


            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? iAccountQID = null;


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
            iAccountQID = (Guid)iAcc["iQID"];

            iCore.Pos.POS_Collector_Customers Collector_Customers = new iCore.Pos.POS_Collector_Customers(Hallmark);

            try
            {
                #region POS_Collector_Customers_Sp_Del  
                Collector_Customers.POS_Collector_Customers_Sp_Del(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    CollectorQID,
                                                    CustomerQID,
                                                    SID,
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
                case "CollectorQID": result = true; break;
                case "CustomerQID": result = true; break;
                case "SID": result = true; break;
                case "Start": result = true; break;
                case "End": result = true; break;
                case "IsActive": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "CollectorQID_Name": result = true; break;
                case "iLangCollectorQID_Name": result = true; break;
                case "CustomerQID_Name": result = true; break;
                case "iLangCustomerQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        string Get_POS_Att_Collector_Customers_Qry(System.Guid? CollectorQID, System.Guid? CustomerQID, System.Int32? SID)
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

            iCore.Pos.POS_Collector_Customers Collector_Customers = new iCore.Pos.POS_Collector_Customers(Hallmark);


            try
            {
                Collector_Customers.POS_Collector_Customers_Sp_Qry(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                   CollectorQID,
                                    CustomerQID,
                                    SID,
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


            foreach (System.Data.DataRow dr in Collector_Customers.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Collector_Customers.Columns)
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
