using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Xml.Linq;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Reflection.Emit;

namespace DMC_System.iServices.Core.Arc
{
    /// <summary>
    /// Summary description for File_Upload
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class File_Upload : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public File_Upload()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public void UploadAttachment()
        {
            int v = HttpContext.Current.Request.Form.Keys.Count;
            string[] Value = new string[v];

            for (int V = 0; V < v; V++)
            {
                Value[V] = HttpContext.Current.Request.Form[V];
            }

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Value[0];
            string ClientMachineName = Value[1];
            string UserName = Value[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                //result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    //result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return;
                }
            }
            catch (Exception e)
            {
                //result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return;
            }
            #endregion

            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.DateTime? UploadDateTime = DateTime.Now;
            System.String ReferenceModule = Value[3];
            System.String ReferenceID = Value[4];

            System.DateTime? ReferenceDate = null;
            if (Value[5] != null && Value[5].Length != 0)
                ReferenceDate = Convert.ToDateTime(Value[5]);
            else ReferenceDate = DateTime.Now;

            System.Guid? SourceQID1 = new Guid(Value[6]);

            System.Guid? SourceQID2 = null;
            if (Value[7] != null && Value[7].Length != 0)
                SourceQID2 = new Guid(Value[7]);

            System.Guid? SourceQID3 = null;
            if (Value[8] != null && Value[8].Length != 0)
                SourceQID3 = new Guid(Value[8]);

            System.Int32? SourceSID = null;
            if (Value[9] != null && Value[9].Length != 0)
                SourceSID = Convert.ToInt32(Value[9]);

            System.String SourceID = Value[10];
            if (Value[10] != null && Value[8].Length != 0)
                SourceID = Value[10];

            System.Guid? FolderQID = null;
            System.Guid? ClassQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? TypeQID = null;


            System.Boolean? IsDeleted = false;
            Guid? iAccountQID = new Guid(Value[11]);



            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String iEntry = HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iArc-Files";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            string ANSIDate = "1/1/2020";


            #endregion

            HttpFileCollection files = HttpContext.Current.Request.Files;
            iCore.Arc.iArc_Files iArc_Files = new iCore.Arc.iArc_Files(Hallmark);

            System.String directoryName = "/iForms/Archive/Files/";
            if (ReferenceModule != null)
            {
                directoryName += ReferenceModule + "/";
            }

            System.String orignalVirtualPath = "/iForms/Archive/Files/";
            if (ReferenceModule != null)
            {
                orignalVirtualPath += ReferenceModule + "/";
            }

            directoryName = HttpContext.Current.Server.MapPath(directoryName);

            System.IO.DirectoryInfo directoryInfo = new DirectoryInfo(directoryName);

            if (!directoryInfo.Exists)
                directoryInfo.Create();

            //try
            //{
            for (int i = 0; i < files.Count; i++)
            {
                System.Guid? iQID = null;
                System.String iUID = "";
                System.DateTime? CreationTime = null;
                System.String Directory = null;
                System.Boolean? Exists = null;
                System.String Extension = null;
                System.String FullName = null;
                System.Boolean? IsReadOnly = null;
                System.DateTime? LastAccessTime = null;
                System.DateTime? LastWriteTime = null;
                System.Int32? Length = null;
                System.String PhysicalPath = null;
                System.String VirtualPath = orignalVirtualPath;

                System.Int32? Height = null;
                System.Int32? Width = null;
                System.String SystemDescription = "Origin Name: ";
                System.String Description = null;  //"File Uploaded On:" + DateTime.Now.ToShortDateString();

                HttpPostedFile file = files[i];
                string ofilename;
                string fname;
                bool isimg = file.ContentType.StartsWith("image/");

                // Checking for Internet Explorer  
                if (HttpContext.Current.Request.Browser.Browser.ToUpper() == "IE" ||
                    HttpContext.Current.Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
                {
                    string[] testfiles = file.FileName.Split(new char[] { '\\' });
                    fname = testfiles[testfiles.Length - 1];
                }
                else
                {
                    fname = file.FileName;
                }
                ofilename = fname;
                SystemDescription += ofilename;

                // Get the complete folder path and store the file inside it.
                System.IO.FileInfo info = new System.IO.FileInfo(fname);

                string filename = directoryInfo.FullName + ReferenceID.Replace(" ", "").Replace("%20", "") + info.Extension;
                VirtualPath += ReferenceID.Replace(" ", "").Replace("%20", "") + info.Extension;
                //fname = HttpContext.Current.Server.MapPath(filename);
                info = new System.IO.FileInfo(filename);
                int n = 0;

                while (info.Exists)
                {
                    filename = directoryInfo.FullName + ReferenceID.Replace(" ", "").Replace("%20", "") + "_" + n.ToString() + info.Extension;
                    VirtualPath = orignalVirtualPath + ReferenceID.Replace(" ", "").Replace("%20", "") + "_" + n.ToString() + info.Extension;
                    n++;
                    info = new System.IO.FileInfo(filename);
                }

                file.SaveAs(filename);

                #region
                Directory = info.Directory.FullName;
                Exists = info.Exists;
                Extension = info.Extension;
                FullName = info.FullName;
                IsReadOnly = info.IsReadOnly;

                PhysicalPath = info.FullName;

                if (info.CreationTime <= Convert.ToDateTime(ANSIDate) ||
                    info.LastAccessTime <= Convert.ToDateTime(ANSIDate) ||
                    info.LastAccessTime <= Convert.ToDateTime(ANSIDate))
                {
                    CreationTime = DateTime.Now;
                    LastAccessTime = null;
                    LastWriteTime = null;
                }
                else
                {
                    CreationTime = info.CreationTime;
                    LastAccessTime = info.LastAccessTime;
                    LastWriteTime = info.LastWriteTime;
                }
                Length = file.ContentLength;

                if (isimg)
                {
                    Image image = Image.FromFile(filename);
                    Width = image.Width;
                    Height = image.Height;
                }
                #endregion



                iArc_Files.iArc_Files_Sp_Ins(
                #region iArc_Files_Sp_Ins
                        iSession,
                        iLang,
                        ref iProcess,
                        ref iQID,
                        iUID,
                        UploadDateTime,
                        CreationTime,
                        Directory,
                        Exists,
                        Extension,
                        FullName,
                        IsReadOnly,
                        LastAccessTime,
                        LastWriteTime,
                        Length,
                        PhysicalPath,
                        VirtualPath,
                        Height,
                        Width,
                        ReferenceModule,
                        ReferenceID,
                        ReferenceDate,
                        SourceQID1,
                        SourceQID2,
                        SourceQID3,
                        SourceSID,
                        SourceID,
                        FolderQID,
                        ClassQID,
                        CategoryQID,
                        TypeQID,
                        Description,
                        SystemDescription,
                        IsDeleted,
                        iAccountQID,
                        iEntry,
                        iEntryTime,
                        iEntrySystem,
                        iEntryDevice,
                        iUser,
                        ref iMessage,
                        ref iMessageText
                #endregion
                        );

                iMessageText = "Number of effected rows is " + iArc_Files.Rows.Count.ToString();
            }
            //}
            //catch (Exception e)
            //{
            //    //result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
            //    return;
            //}

        }
    }
}
