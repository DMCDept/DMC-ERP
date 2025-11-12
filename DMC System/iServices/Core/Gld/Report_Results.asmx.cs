using DocumentFormat.OpenXml.Office2010.PowerPoint;
using DocumentFormat.OpenXml.Wordprocessing;
using Org.BouncyCastle.Crypto;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Security;
using System.Web.Services;
using System.Web.Services.Description;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Reports
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Report_Results : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Report_Results()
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

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;
            if (Data[2].Length != 0)
                iAccountQID = new Guid(Data[2]);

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

            iCore.GLD.iGld_Charts charts = new iCore.GLD.iGld_Charts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = charts.GetOrigin(
                    iQID,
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

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;
            if (Data[2].Length != 0)
                iAccountQID = new Guid(Data[2]);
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

            iCore.GLD.iGld_Charts charts = new iCore.GLD.iGld_Charts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = charts.GetView(
                    iQID,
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





        //[WebMethod(EnableSession = true)]
        //[WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        //[ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        //public string iGld_Report_Results_Sp_Qry(string[] Credential, string[] Data)
        //{
        //    string result = "";

        //    #region Security
        //    string MachineName = HttpContext.Current.Server.MachineName;
        //    iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

        //    string ClientHallmark = Credential[0];
        //    string ClientMachineName = Credential[1];
        //    string UserName = Credential[2].Trim();
        //    iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

        //    if (!validateClient.IsValidated())
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
        //        return result;
        //    }


        //    try
        //    {
        //        if (!validateClient.IsUserValidated())
        //        {
        //            result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
        //            return result;
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
        //        return result;
        //    }

        //    try
        //    {
        //        ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
        //        ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
        //        UserName = Credential[2].Trim();
        //        UserName = low.Decrypt(UserName, Hallmark);

        //        if (UserName != HttpContext.Current.User.Identity.Name)
        //        {
        //            result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
        //            return result;
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
        //        return result;
        //    }
        //    #endregion


        //    languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

        //    #region Paramater
        //    System.Int32 iAffectedRowsNo = 0;
        //    System.Guid? iSession = null;
        //    System.String iLang = this.LanguageCode;
        //    System.Int32? iProcess = null;


        //    System.Guid? ChartQID = null;
        //    if (Data[0].Length != 0)
        //        ChartQID = new Guid(Data[0]);

        //    System.Guid? iQID = null;
        //    if (Data[1].Length != 0)
        //        iQID = new Guid(Data[1]);

        //    System.Guid? iAccountQID = null;
        //    System.String iUser = UserName;
        //    System.Int32? iMessage = null;
        //    System.String iMessageText = null;

        //    System.String Top = null;
        //    if (Data[12].Length != 0)
        //        Top = Data[12];

        //    System.String Where = null;
        //    if (Data[13].Length != 0)
        //        Where = Data[13];


        //    System.String Keyword = null;
        //    if (Data[14].Length != 0)
        //        Keyword = Data[14];


        //    System.String Order = null;
        //    if (Data[15].Length != 0)
        //        Order = Data[15];

        //    System.Data.DataRow iAcc;
        //    if (HttpContext.Current.Session["iAcc"] == null)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
        //        return result;
        //    }
        //    else
        //    {
        //        iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
        //        iAccountQID = (Guid)iAcc["iQID"];
        //    }
        //    #endregion

        //    iCore.Gld.iGld_Report_Results _Reports = new iCore.Gld.iGld_Report_Results();

        //    #region Reports
        //    try
        //    {
        //        #region iGld_Report_Results_Sp_Qry  

        //        _Reports.iGld_Report_Results_Sp_Qry(
        //                                        ref iAffectedRowsNo,
        //                                        iSession,
        //                                        iLang,
        //                                        ref iProcess,
        //                                        ChartQID,
        //                                        iQID,
        //                                        iUser,
        //                                        ref iMessage,
        //                                        ref iMessageText,
        //                                        Top,
        //                                        Where,
        //                                        Keyword,
        //                                        Order);
        //        #endregion
        //        if (iMessageText != null)
        //            iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
        //        return result;
        //    }


        //    JavaScriptSerializer Js = new JavaScriptSerializer();
        //    List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
        //    Dictionary<string, string> row;


        //    foreach (System.Data.DataRow dr in DataTable.Rows)
        //    {
        //        row = new Dictionary<string, string>();

        //        foreach (System.Data.DataColumn dc in dataTable.Columns)
        //        {
        //            if (!Accept(dc.ColumnName))
        //                continue;
        //            row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
        //        }

        //        rows.Add(row);
        //    }
        //    #endregion

        //    #region TotalRecordsNo
        //    int TotalRecordsNo = 0;

        //    try
        //    {
        //        #region iGld_Report_Results_Fn_Count  
        //        TotalRecordsNo = Reports.iGld_Report_Results_Fn_Count(null);
        //        #endregion
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
        //        return result;
        //    }


        //    #endregion

        //    #region RecordsNo
        //    int RecordsNo = iAffectedRowsNo;
        //    #endregion

        //    #region ResultOfRecords
        //    int? ResultOfRecords = 0;
        //    try
        //    {
        //        #region iGld_Report_Results_Sp_Qry_Count  
        //        Reports.iGld_Report_Results_Sp_Qry_Count(
        //                                        ref iAffectedRowsNo,
        //                                        iSession,
        //                                        iLang,
        //                                        ref iProcess,
        //                                        iQID,
        //                                        ContactQID,
        //                                        JobQID,
        //                                        LocationQID,
        //                                        DepartmentQID,
        //                                        CurrencyQID,
        //                                        ClassQID,
        //                                        CategoryQID,
        //                                        DivisionQID,
        //                                        SectorQID,
        //                                        SectionQID,
        //                                        GroupQID,
        //                                        //iAccountQID,
        //                                        iUser,
        //                                        ref iMessage,
        //                                        ref iMessageText,
        //                                        Where,
        //                                        Keyword,
        //                                        ref ResultOfRecords);
        //        #endregion
        //        if (iMessageText != null)
        //            iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
        //        return result;
        //    }


        //    #endregion



        //    result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
        //    result += "\"iData\":";

        //    result += Js.Serialize(rows);
        //    result += ",\"TotalRecordsNo\":";
        //    result += TotalRecordsNo.ToString();
        //    result += ",\"RecordsNo\":";
        //    result += RecordsNo.ToString();
        //    result += ",\"ResultOfRecords\":";
        //    result += ResultOfRecords.ToString();

        //    result += "\n}";

        //    return result;
        //}


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Report_Results_Sp_Qry(string[] Credential, string[] Data)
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



            int? SID = null;

            if (Data != null && Data.Length > 0 && !string.IsNullOrWhiteSpace(Data[1]))
            {
                SID = Convert.ToInt32(Data[1]);
            }



            System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);


            System.Guid? ReportQID = null;
            if (Data[3].Length != 0)
                ReportQID = new Guid(Data[3]);

            System.Guid? SectionQID = null;
            if (Data[4].Length != 0)
                SectionQID = new Guid(Data[4]);

           
            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[5].Length != 0)
                Top = Data[5];

            System.String Where = null;
            if (Data[6].Length != 0)
                Where = Data[6];


            System.String Keyword = null;
            if (Data[7].Length != 0)
                Keyword = Data[7];


            System.String Order = null;
            if (Data[8].Length != 0)
                Order = Data[8];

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

            iCore.Gld.iGld_Report_Results _Reports = new iCore.Gld.iGld_Report_Results();

            #region _Reports
            try
            {
                #region iGld_Report_Results_Sp_Qry  
                _Reports.iGld_Report_Results_Sp_Qry(
                                                ref iAffectedRowsNo,
                                                iSession,
                                                iLang,
                                                ref iProcess,
                                                iQID,
                                                SID,
                                                ChartQID,
                                                ReportQID,
                                                SectionQID,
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


            foreach (System.Data.DataRow dr in _Reports.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Reports.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iGld_Report_Results_Fn_Count  
                TotalRecordsNo = _Reports.iGld_Report_Results_Fn_Count(ChartQID,SID);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iGld_Report_Results_Sp_Qry_Count  
                _Reports.iGld_Report_Results_Fn_Count(
                                                ChartQID,
                                                SID
                                               );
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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";

            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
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
        public string iGld_Report_Results_Sp_Ins(string[] Credential, string[] Data)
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

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            // 0 - iQID
            System.Guid? iQID = null;
            if (Data != null && Data.Length > 0 && !string.IsNullOrWhiteSpace(Data[0]))
                iQID = new Guid(Data[0]);

            // 1 - SID
            int? SID = null;
            if (Data != null && Data.Length > 1 && !string.IsNullOrWhiteSpace(Data[1]))
                SID = Convert.ToInt32(Data[1]);

            // 2 - iUID
            System.String iUID = null;
            if (Data != null && Data.Length > 2 && !string.IsNullOrWhiteSpace(Data[2]))
                iUID = Data[2];

            // 3 - ChartQID
            System.Guid? ChartQID = null;
            if (Data != null && Data.Length > 3 && !string.IsNullOrWhiteSpace(Data[3]))
                ChartQID = new Guid(Data[3]);

            // 4 - ReportQID
            System.Guid? ReportQID = null;
            if (Data != null && Data.Length > 4 && !string.IsNullOrWhiteSpace(Data[4]))
                ReportQID = new Guid(Data[4]);

            // 5 - SectionQID
            System.Guid? SectionQID = null;
            if (Data != null && Data.Length > 5 && !string.IsNullOrWhiteSpace(Data[5]))
                SectionQID = new Guid(Data[5]);

            // 6 - YearQID
            System.Guid? YearQID = null;
            if (Data != null && Data.Length > 6 && !string.IsNullOrWhiteSpace(Data[6]))
                YearQID = new Guid(Data[6]);

            // 7 - PeriodQID
            System.Guid? PeriodQID = null;
            if (Data != null && Data.Length > 7 && !string.IsNullOrWhiteSpace(Data[7]))
                PeriodQID = new Guid(Data[7]);

            // 8 - FromDate
            DateTime? FromDate = null;
            if (Data != null && Data.Length > 8 && !string.IsNullOrWhiteSpace(Data[8]))
            {
                if (DateTime.TryParse(Data[8], out var parsedFrom))
                    FromDate = parsedFrom;
            }

            // 9 - ToDate
            DateTime? ToDate = null;
            if (Data != null && Data.Length > 9 && !string.IsNullOrWhiteSpace(Data[9]))
            {
                if (DateTime.TryParse(Data[9], out var parsedTo))
                    ToDate = parsedTo;
            }

            // 10 - Value (decimal)
            Decimal? Value = null;
            if (Data != null && Data.Length > 10 && !string.IsNullOrWhiteSpace(Data[10]))
            {
                if (decimal.TryParse(Data[10], out var dec))
                    Value = dec;
            }

            // 11 - GroupQID
            System.Guid? GroupQID = null;
            if (Data != null && Data.Length > 11 && !string.IsNullOrWhiteSpace(Data[11]))
                GroupQID = new Guid(Data[11]);

            // 12 - AccountQID  (دي كانت غلط عندك)
            System.Guid? AccountQID = null;
            if (Data != null && Data.Length > 12 && !string.IsNullOrWhiteSpace(Data[12]))
                AccountQID = new Guid(Data[12]);

            // 13 - CurrencyQID
            System.Guid? CurrencyQID = null;
            if (Data != null && Data.Length > 13 && !string.IsNullOrWhiteSpace(Data[13]))
                CurrencyQID = new Guid(Data[13]);

            // 14 - AnalyticalQID
            System.Guid? AnalyticalQID = null;
            if (Data != null && Data.Length > 14 && !string.IsNullOrWhiteSpace(Data[14]))
                AnalyticalQID = new Guid(Data[14]);

            // 15 - AUnitQID
            System.Guid? AUnitQID = null;
            if (Data != null && Data.Length > 15 && !string.IsNullOrWhiteSpace(Data[15]))
                AUnitQID = new Guid(Data[15]);

            // 16 - BankAccountQID
            System.Guid? BankAccountQID = null;
            if (Data != null && Data.Length > 16 && !string.IsNullOrWhiteSpace(Data[16]))
                BankAccountQID = new Guid(Data[16]);

            // 17 - ReportDate
            DateTime? ReportDate = null;
            if (Data != null && Data.Length > 17 && !string.IsNullOrWhiteSpace(Data[17]))
            {
                if (DateTime.TryParse(Data[17], out var parsedReportDate))
                    ReportDate = parsedReportDate;
            }

            // 18 - CompareTime (short?)
            short? CompareTime = null;
            if (Data != null && Data.Length > 18 && !string.IsNullOrWhiteSpace(Data[18]))
            {
                if (short.TryParse(Data[18], out var ct))
                    CompareTime = ct;
            }

            // 19 - Exchange (byte?)
            Byte? Exchange = null;
            if (Data != null && Data.Length > 19 && !string.IsNullOrWhiteSpace(Data[19]))
            {
                if (Byte.TryParse(Data[19], out var bx))
                    Exchange = bx;
            }

            // 20 - ExchangeValue (decimal)
            Decimal? ExchangeValue = null;
            if (Data != null && Data.Length > 20 && !string.IsNullOrWhiteSpace(Data[20]))
            {
                if (decimal.TryParse(Data[20], out var exv))
                    ExchangeValue = exv;
            }

            // 21 - LocalValue (decimal)
            Decimal? LocalValue = null;
            if (Data != null && Data.Length > 21 && !string.IsNullOrWhiteSpace(Data[21]))
            {
                if (decimal.TryParse(Data[21], out var locv))
                    LocalValue = locv;
            }

            // 22 - Impact (string) — لو موجود
            System.String Impact = null;
            if (Data != null && Data.Length > 22 && !string.IsNullOrWhiteSpace(Data[22]))
                Impact = Data[22];

            // ثابتة عندك
            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGLD-Reports";

            System.String iModify = HttpContext.Current.User.Identity.Name;
            System.DateTime? iModifyTime = DateTime.Now;
            System.String iModifySystem = "DMS-iGLD-Reports";
            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            // حساب الـ iAcc من السيشن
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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;

            #endregion

            iCore.Gld.iGld_Report_Results _Reports = new iCore.Gld.iGld_Report_Results();


            try
            {
                #region iGld_Report_Results_Sp_Ins
                _Reports.iGld_Report_Results_Sp_Ins(
                    iSession,
                    iLang,
                   ref iProcess,
                   ref iQID,
                   SID,
                   iUID,
                   ChartQID,
                   ReportQID,
                   SectionQID,
                   YearQID,
                   PeriodQID,
                   FromDate,
                   ToDate,
                   CompareTime,
                   GroupQID,
                   AccountQID,
                   CurrencyQID,
                   AnalyticalQID,
                   AUnitQID,
                   BankAccountQID,
                   ReportDate,
                   Value,
                   Exchange,
                   ExchangeValue,
                   LocalValue,
                   Impact,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText
                  );
                #endregion
                iMessageText = "Number of effected rows is " + _Reports.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetReports(ReportQID);
            result += "\n}";
            return result;

        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Report_Results_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            // 4 - iQID
            System.Guid? iQID = null;
            if (Data != null && Data.Length > 0 && !string.IsNullOrWhiteSpace(Data[0]))
                iQID = new Guid(Data[0]);

            // 5 - iQIDOld
            System.Guid? iQIDOld = null;
            if (Data != null && Data.Length > 1 && !string.IsNullOrWhiteSpace(Data[1]))
                iQIDOld = new Guid(Data[1]);

            // 6 - SID
            System.Int32? SID = null;
            if (Data != null && Data.Length > 2 && !string.IsNullOrWhiteSpace(Data[2]))
                SID = Convert.ToInt32(Data[2]);

            // 7 - SIDOld
            System.Int32? SIDOld = null;
            if (Data != null && Data.Length > 3 && !string.IsNullOrWhiteSpace(Data[3]))
                SIDOld = Convert.ToInt32(Data[3]);

            // 8 - iUID
            System.String iUID = null;
            if (Data != null && Data.Length > 4 && !string.IsNullOrWhiteSpace(Data[4]))
                iUID = Data[4];

            // 9 - ChartQID
            System.Guid? ChartQID = null;
            if (Data != null && Data.Length > 5 && !string.IsNullOrWhiteSpace(Data[5]))
                ChartQID = new Guid(Data[5]);

            // 10 - ReportQID
            System.Guid? ReportQID = null;
            if (Data != null && Data.Length > 6 && !string.IsNullOrWhiteSpace(Data[6]))
                ReportQID = new Guid(Data[6]);

            // 11 - SectionQID
            System.Guid? SectionQID = null;
            if (Data != null && Data.Length > 7 && !string.IsNullOrWhiteSpace(Data[7]))
                SectionQID = new Guid(Data[7]);

            // 12 - YearQID
            System.Guid? YearQID = null;
            if (Data != null && Data.Length > 8 && !string.IsNullOrWhiteSpace(Data[8]))
                YearQID = new Guid(Data[8]);

            // 13 - PeriodQID
            System.Guid? PeriodQID = null;
            if (Data != null && Data.Length > 9 && !string.IsNullOrWhiteSpace(Data[9]))
                PeriodQID = new Guid(Data[9]);

            // 14 - FromDate
            System.DateTime? FromDate = null;
            if (Data != null && Data.Length > 10 && !string.IsNullOrWhiteSpace(Data[10]))
            {
                if (System.DateTime.TryParse(Data[10], out var parsedFrom))
                    FromDate = parsedFrom;
            }

            // 15 - ToDate
            System.DateTime? ToDate = null;
            if (Data != null && Data.Length > 11 && !string.IsNullOrWhiteSpace(Data[11]))
            {
                if (System.DateTime.TryParse(Data[11], out var parsedTo))
                    ToDate = parsedTo;
            }

            // 16 - CompareTime (short?)
            System.Int16? CompareTime = null;
            if (Data != null && Data.Length > 12 && !string.IsNullOrWhiteSpace(Data[12]))
            {
                if (System.Int16.TryParse(Data[12], out var ct))
                    CompareTime = ct;
            }

            // 17 - GroupQID
            System.Guid? GroupQID = null;
            if (Data != null && Data.Length > 13 && !string.IsNullOrWhiteSpace(Data[13]))
                GroupQID = new Guid(Data[13]);

            // 18 - AccountQID
            System.Guid? AccountQID = null;
            if (Data != null && Data.Length > 14 && !string.IsNullOrWhiteSpace(Data[14]))
                AccountQID = new Guid(Data[14]);

            // 19 - CurrencyQID
            System.Guid? CurrencyQID = null;
            if (Data != null && Data.Length > 15 && !string.IsNullOrWhiteSpace(Data[15]))
                CurrencyQID = new Guid(Data[15]);

            // 20 - AnalyticalQID
            System.Guid? AnalyticalQID = null;
            if (Data != null && Data.Length > 16 && !string.IsNullOrWhiteSpace(Data[16]))
                AnalyticalQID = new Guid(Data[16]);

            // 21 - AUnitQID
            System.Guid? AUnitQID = null;
            if (Data != null && Data.Length > 17 && !string.IsNullOrWhiteSpace(Data[17]))
                AUnitQID = new Guid(Data[17]);

            // 22 - BankAccountQID
            System.Guid? BankAccountQID = null;
            if (Data != null && Data.Length > 18 && !string.IsNullOrWhiteSpace(Data[18]))
                BankAccountQID = new Guid(Data[18]);

            // 23 - ReportDate
            System.DateTime? ReportDate = null;
            if (Data != null && Data.Length > 19 && !string.IsNullOrWhiteSpace(Data[19]))
            {
                if (System.DateTime.TryParse(Data[19], out var parsedReportDate))
                    ReportDate = parsedReportDate;
            }

            // 24 - Value (decimal?)
            System.Decimal? Value = null;
            if (Data != null && Data.Length > 20 && !string.IsNullOrWhiteSpace(Data[20]))
            {
                if (System.Decimal.TryParse(Data[20], out var dec))
                    Value = dec;
            }

            // 25 - Exchange (byte?)
            System.Byte? Exchange = null;
            if (Data != null && Data.Length > 21 && !string.IsNullOrWhiteSpace(Data[21]))
            {
                if (System.Byte.TryParse(Data[21], out var ex))
                    Exchange = ex;
            }

            // 26 - ExchangeValue
            System.Decimal? ExchangeValue = null;
            if (Data != null && Data.Length > 22 && !string.IsNullOrWhiteSpace(Data[22]))
            {
                if (System.Decimal.TryParse(Data[22], out var exv))
                    ExchangeValue = exv;
            }

            // 27 - LocalValue
            System.Decimal? LocalValue = null;
            if (Data != null && Data.Length > 23 && !string.IsNullOrWhiteSpace(Data[23]))
            {
                if (System.Decimal.TryParse(Data[23], out var locv))
                    LocalValue = locv;
            }

            // 28 - Impact
            System.String Impact = null;
            if (Data != null && Data.Length > 24 && !string.IsNullOrWhiteSpace(Data[24]))
                Impact = Data[24];


            // 29 - iAccountQID من السيشن
            System.Guid? iAccountQID = null;
            System.Data.DataRow iAcc;
            if (System.Web.HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)System.Web.HttpContext.Current.Session["iAcc"];
                iAccountQID = (System.Guid)iAcc["iQID"];
            }

            // 30 - iModify
            System.String iModify = System.Web.HttpContext.Current.User.Identity.Name;

            // 31 - iModifyTime
            System.DateTime? iModifyTime = System.DateTime.Now;

            // 32 - iModifySystem
            System.String iModifySystem = "DMS-iGLD-Reports";

            // 33 - iModifyDevice
            System.String iModifyDevice = System.Web.HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            // 34 - iUser
            System.String iUser = UserName;

            // 35 - iMessage
            System.Int32? iMessage = null;

            // 36 - iMessageText
            System.String iMessageText = null;

            #endregion

            iCore.Gld.iGld_Report_Results _Reports = new iCore.Gld.iGld_Report_Results();


            try
            {
                #region iGLld_Reports_Sp_Upd
                _Reports.iGld_Report_Results_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   iQID,
                   iQIDOld,
                   SID,
                   SIDOld,

                   iUID,
                   ChartQID,
                   ReportQID,
                   SectionQID,
                   YearQID,
                   PeriodQID,
                   FromDate,
                   ToDate,
                   CompareTime,
                   GroupQID,
                   AccountQID,
                   CurrencyQID,
                   AnalyticalQID,
                   AUnitQID,
                   BankAccountQID,
                   ReportDate,
                   Value,
                   Exchange,
                   ExchangeValue,
                   LocalValue,
                   Impact,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + _Reports.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in _Reports.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Reports.Columns)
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
        public string iGld_Report_Results_Sp_Del(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);





            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);


            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[2]);

            System.Int32? iReference = null;
            if (Data[3].Length != 0)
                iReference = Convert.ToInt32(Data[3]);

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
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Gld.iGld_Report_Results _Reports = new iCore.Gld.iGld_Report_Results(Hallmark);


            try
            {
                _Reports.iGld_Report_Results_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 iQID,
                                 SID,
                                 iUser,
                                 ref iMessage,
                                 ref iMessageText,
                                 iDeleteRelatedData,
                                 iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        string GetReports(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
                                            
                                           
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? ChartQID = null;
            System.Guid? ReportQID = null;
            System.Guid? SectionQID = null;
            System.Int32? SID = null;
            System.Guid? AccountQID = null;
            System.Guid? iAccountQID = null; 
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Gld.iGld_Report_Results _Reports = new iCore.Gld.iGld_Report_Results();
            #region GetReports
            _Reports.iGld_Report_Results_Sp_Qry(
                                            ref iAffectedRowsNo,
                                            iSession,
                                            iLang,
                                            ref iProcess,
                                            iQID,
                                            SID,
                                            ChartQID,
                                            ReportQID,
                                            SectionQID,
                                            iUser,
                                            ref iMessage,
                                            ref iMessageText,
                                            Top,
                                            Where,
                                            Keyword,
                                            Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in _Reports.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Reports.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "ReportType": result = true; break;
                case "LayoutType": result = true; break;
                case "IncludeZeroRows": result = true; break;
                case "CurrencyQID": result = true; break;
                case "CurrencyMode": result = true; break;
                case "CategoryQID": result = true; break;
                case "DivisionQID": result = true; break;
                case "SectorQID": result = true; break;
                case "SectionQID": result = true; break;
                case "GroupQID": result = true; break;
                case "Join": result = true; break;
                case "Hiring": result = true; break;
                case "Working": result = true; break;
                case "iAccountQID": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "JobQID_Name": result = true; break;
                case "LocationQID_Name": result = true; break;
                case "DepartmentQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "ClassQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "DivisionQID_Name": result = true; break;
                case "SectorQID_Name": result = true; break;
                case "SectionQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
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
       

    }
}
